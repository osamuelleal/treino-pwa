#!/usr/bin/env python3
"""Builds the curated exercise catalog for the prototype.

Downloads the free GymVisual-preview media (180x180, shown with permission at
hasaneyldrm/exercises-dataset) and writes src/data/catalog.json with Portuguese
names, muscle/equipment taxonomy and how-to steps.

Media is meant for prototyping only: © Gym visual — https://gymvisual.com/
"""
import json
import os
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/"
DATASET = os.environ.get(
    "EXERCISES_DATASET",
    os.path.join(ROOT, "scripts", ".cache", "exercises.json"),
)

CATALOG = [
    # CHEST
    ("0025", "Supino reto com barra", "chest", "barbell", [
        "Deite no banco e segure a barra um pouco mais aberta que os ombros.",
        "Desça a barra até a linha do peito, controlando os cotovelos.",
        "Empurre de volta até estender os braços sem travar os cotovelos.",
    ]),
    ("0289", "Supino reto com halteres", "chest", "dumbbell", [
        "Deite no banco com um halter em cada mão, palmas voltadas para frente.",
        "Desça os halteres ao lado do peito e empurre para cima até quase encostar.",
    ]),
    ("0314", "Supino inclinado com halteres", "chest", "dumbbell", [
        "Ajuste o banco entre 30° e 45° e deite com um halter em cada mão.",
        "Desça os halteres até a altura do peito e empurre para cima, controlando a descida.",
    ]),
    ("0047", "Supino inclinado com barra", "chest", "barbell", [
        "Deite no banco inclinado e segure a barra na largura dos ombros ou um pouco mais aberta.",
        "Desça a barra até a parte alta do peito e empurre até estender os braços.",
    ]),
    ("0577", "Supino na máquina", "chest", "machine", [
        "Ajuste o assento para que as pegadas fiquem na linha do peito.",
        "Empurre as alças para frente até estender os braços e volte controlando.",
    ]),
    ("0155", "Crossover na polia", "chest", "cable", [
        "Posicione as polias na altura dos ombros e segure uma alça em cada mão.",
        "Com os cotovelos levemente flexionados, traga as mãos à frente do peito e volte devagar.",
    ]),
    ("0662", "Flexão de braço", "chest", "bodyweight", [
        "Apoie as mãos no chão um pouco mais abertas que os ombros e mantenha o corpo reto.",
        "Desça o peito até perto do chão flexionando os cotovelos e empurre de volta.",
    ]),
    ("0308", "Crucifixo com halteres", "chest", "dumbbell", [
        "Deite no banco com os halteres acima do peito e cotovelos levemente flexionados.",
        "Abra os braços até sentir alongar o peito e feche de volta pelo mesmo caminho.",
    ]),
    # TRICEPS
    ("0201", "Tríceps na polia (barra)", "triceps", "cable", [
        "Fique de pé de frente para a polia alta e segure a barra na altura do peito.",
        "Estenda os cotovelos empurrando a barra para baixo até esticar os braços e volte controlando.",
    ]),
    ("0200", "Tríceps na polia com corda", "triceps", "cable", [
        "Segure a corda com as mãos juntas diante do peito, cotovelos colados ao corpo.",
        "Empurre para baixo separando as pontas da corda no final e retorne devagar.",
    ]),
    ("0060", "Tríceps testa com barra", "triceps", "barbell", [
        "Deite no banco segurando a barra com as mãos um pouco mais fechadas que os ombros.",
        "Flexione os cotovelos levando a barra até perto da testa e estenda de volta sem mover os braços.",
    ]),
    ("2188", "Tríceps francês com halter", "triceps", "dumbbell", [
        "Sente-se com um halter seguro pelas duas mãos acima da cabeça, braços estendidos.",
        "Desça o halter atrás da cabeça flexionando os cotovelos e estenda de volta.",
    ]),
    ("0129", "Mergulho no banco", "triceps", "bodyweight", [
        "Apoie as mãos na borda do banco atrás do corpo e os pés à frente no chão.",
        "Desça o quadril flexionando os cotovelos até 90° e empurre de volta estendendo os braços.",
    ]),
    ("0607", "Extensão de tríceps na máquina", "triceps", "machine", [
        "Sente-se e apoie os cotovelos no apoio da máquina, segurando as alças.",
        "Empurre as alças para baixo estendendo os cotovelos e retorne controlando.",
    ]),
    # SHOULDERS
    ("0405", "Desenvolvimento com halteres", "shoulders", "dumbbell", [
        "Sente-se com o encosto reto e segure os halteres na altura dos ombros, palmas para frente.",
        "Empurre os halteres para cima até quase estender os braços e desça controlando.",
    ]),
    ("0091", "Desenvolvimento militar", "shoulders", "barbell", [
        "Sente-se com a barra apoiada na parte da frente dos ombros, mãos um pouco mais abertas que os ombros.",
        "Empurre a barra para cima até estender os braços e desça até o queixo.",
    ]),
    ("0334", "Elevação lateral com halteres", "shoulders", "dumbbell", [
        "Em pé, segure os halteres ao lado do corpo com os cotovelos levemente flexionados.",
        "Eleve os braços para os lados até a altura dos ombros e desça devagar.",
    ]),
    ("0178", "Elevação lateral na polia", "shoulders", "cable", [
        "Fique de lado para a polia baixa e segure a alça com a mão oposta, braço ao lado do corpo.",
        "Eleve o braço para o lado até a altura do ombro e retorne controlando.",
    ]),
    ("0584", "Elevação lateral na máquina", "shoulders", "machine", [
        "Sente-se com as costas apoiadas e os braços ao lado do corpo segurando as alças.",
        "Eleve os braços para os lados até a linha dos ombros e desça devagar.",
    ]),
    ("0380", "Crucifixo inverso com halteres", "shoulders", "dumbbell", [
        "Incline o tronco à frente com os halteres abaixo dos ombros e cotovelos levemente flexionados.",
        "Abra os braços para os lados até a linha dos ombros e desça controlando.",
    ]),
    ("0310", "Elevação frontal com halteres", "shoulders", "dumbbell", [
        "Em pé, segure os halteres à frente das coxas com as palmas voltadas para o corpo.",
        "Eleve um braço de cada vez à frente até a altura dos ombros e desça devagar.",
    ]),
    # LATS
    ("0652", "Barra fixa", "lats", "bodyweight", [
        "Pendure-se na barra com as mãos um pouco mais abertas que os ombros.",
        "Puxe o corpo para cima levando o peito em direção à barra e desça controlando.",
    ]),
    ("0197", "Puxada na polia", "lats", "cable", [
        "Sente-se com os joelhos apoiados e segure a barra aberta acima da cabeça.",
        "Puxe a barra até a parte alta do peito, leve os cotovelos para baixo e retorne devagar.",
    ]),
    ("2736", "Puxada supinada na máquina", "lats", "machine", [
        "Ajuste o assento e segure as alças com as palmas voltadas para você.",
        "Puxe até a parte alta do peito aproximando os cotovelos do tronco e retorne controlando.",
    ]),
    ("0238", "Pullover reto na polia", "lats", "cable", [
        "Fique de pé de frente para a polia alta segurando a barra com os braços estendidos.",
        "Sem flexionar os cotovelos, leve a barra até as coxas e retorne controlado.",
    ]),
    ("2285", "Pullover na máquina", "lats", "machine", [
        "Sente-se com os cotovelos apoiados nas almofadas e segure as alças à frente.",
        "Leve os braços para baixo e para trás em arco e retorne até sentir alongar os dorsais.",
    ]),
    ("0841", "Barra fixa com peso", "lats", "bodyweight", [
        "Prenda anilhas no cinto ou segure um halter entre as pernas e pendure-se na barra.",
        "Puxe o corpo para cima até o queixo passar da barra e desça controlando.",
    ]),
    ("0073", "Pullover com barra", "lats", "barbell", [
        "Deite em um banco segurando a barra acima do peito com as mãos próximas.",
        "Leve a barra para trás da cabeça em arco com os cotovelos levemente flexionados e volte.",
    ]),
    # UPPER BACK
    ("0027", "Remada curvada com barra", "upperBack", "barbell", [
        "Incline o tronco à frente com os joelhos levemente flexionados e segure a barra na largura dos ombros.",
        "Puxe a barra em direção ao abdômen aproximando as escápulas e desça controlando.",
    ]),
    ("0293", "Remada curvada com halteres", "upperBack", "dumbbell", [
        "Incline o tronco à frente com um halter em cada mão, braços estendidos.",
        "Puxe os halteres em direção à cintura, aperte as costas e desça devagar.",
    ]),
    ("0292", "Remada unilateral com halter", "upperBack", "dumbbell", [
        "Apoie uma mão e um joelho no banco e segure o halter com o outro braço estendido.",
        "Puxe o halter em direção ao quadril, leve o cotovelo para trás e desça controlando.",
    ]),
    ("0861", "Remada baixa na polia", "upperBack", "cable", [
        "Sente-se com os pés apoiados e segure o triângulo ou a barra com os braços estendidos.",
        "Puxe o cabo em direção ao abdômen mantendo as costas retas e retorne devagar.",
    ]),
    ("1350", "Remada sentada na máquina", "upperBack", "machine", [
        "Ajuste o assento e apoie o peito no suporte, segurando as alças à frente.",
        "Puxe as alças para trás aproximando as escápulas e retorne controlando.",
    ]),
    ("0499", "Remada invertida", "upperBack", "bodyweight", [
        "Deite-se sob uma barra baixa e segure-a com as mãos na largura dos ombros, corpo reto.",
        "Puxe o peito em direção à barra e desça controlando até estender os braços.",
    ]),
    # TRAPS
    ("0095", "Encolhimento com barra", "traps", "barbell", [
        "Em pé, segure a barra à frente das coxas com os braços estendidos.",
        "Eleve os ombros em direção às orelhas e desça devagar, sem flexionar os cotovelos.",
    ]),
    ("0406", "Encolhimento com halteres", "traps", "dumbbell", [
        "Em pé, segure um halter em cada mão ao lado do corpo.",
        "Eleve os ombros como se quisesse encostá-los nas orelhas e desça controlando.",
    ]),
    ("0220", "Encolhimento na polia", "traps", "cable", [
        "Fique de pé de frente para a polia baixa segurando a barra com os braços estendidos.",
        "Eleve os ombros até o topo e desça devagar sem mexer os cotovelos.",
    ]),
    ("0767", "Encolhimento no Smith", "traps", "smith", [
        "Posicione-se em pé com a barra guiada à frente das coxas, segurando-a na largura dos ombros.",
        "Eleve os ombros em direção às orelhas e desça controlando.",
    ]),
    # BICEPS
    ("0031", "Rosca direta com barra", "biceps", "barbell", [
        "Em pé, segure a barra com as palmas voltadas para cima e cotovelos junto ao corpo.",
        "Flexione os cotovelos levando a barra até perto dos ombros e desça sem balançar.",
    ]),
    ("0294", "Rosca direta com halteres", "biceps", "dumbbell", [
        "Em pé, segure um halter em cada mão com as palmas voltadas para frente.",
        "Flexione os cotovelos levando os halteres até os ombros e desça controlando.",
    ]),
    ("0313", "Rosca martelo", "biceps", "dumbbell", [
        "Em pé, segure os halteres com as palmas voltadas uma para a outra.",
        "Flexione os cotovelos mantendo os punhos neutros e desça devagar.",
    ]),
    ("0868", "Rosca na polia", "biceps", "cable", [
        "Fique de pé de frente para a polia baixa segurando a barra com as palmas para cima.",
        "Flexione os cotovelos levando a barra até o peito e retorne controlando.",
    ]),
    ("0372", "Rosca Scott com halter", "biceps", "dumbbell", [
        "Sente-se na cadeira Scott com o braço apoiado no suporte e o halter na mão.",
        "Flexione o cotovelo até perto do ombro e desça devagar sem estender totalmente.",
    ]),
    ("0297", "Rosca concentrada", "biceps", "dumbbell", [
        "Sente-se com as pernas abertas e apoie o cotovelo na parte interna da coxa, halter na mão.",
        "Flexione o cotovelo levando o halter até o ombro e desça controlando.",
    ]),
    ("0070", "Rosca Scott com barra", "biceps", "barbell", [
        "Apoie os braços no banco Scott segurando a barra EZ ou reta com as palmas para cima.",
        "Flexione os cotovelos levando a barra até perto dos ombros e desça devagar.",
    ]),
    # QUADS
    ("0043", "Agachamento livre", "quads", "barbell", [
        "Apoie a barra sobre os ombros (trapézio) e fique em pé com os pés na largura dos ombros.",
        "Desça flexionando quadris e joelhos até as coxas ficarem paralelas ao chão e suba empurrando pelos pés.",
    ]),
    ("3281", "Agachamento no Smith", "quads", "smith", [
        "Posicione a barra guiada sobre os ombros e os pés um pouco à frente do corpo.",
        "Desça flexionando os joelhos até as coxas ficarem paralelas e suba controlando.",
    ]),
    ("1760", "Agachamento goblet", "quads", "dumbbell", [
        "Segure um halter na vertical junto ao peito com as duas mãos, pés afastados na largura dos ombros.",
        "Desça o quadril até as coxas ficarem paralelas ao chão e suba empurrando pelos calcanhares.",
    ]),
    ("1463", "Leg press 45°", "quads", "machine", [
        "Sente-se na máquina com os pés apoiados na plataforma na largura dos ombros.",
        "Desça a plataforma flexionando os joelhos até 90° e empurre de volta sem travar os joelhos.",
    ]),
    ("0585", "Cadeira extensora", "quads", "machine", [
        "Sente-se com as costas apoiadas e os tornozelos atrás do rolo, joelhos alinhados ao eixo.",
        "Estenda os joelhos até as pernas ficarem retas e desça controlando.",
    ]),
    ("0054", "Avanço com barra", "quads", "barbell", [
        "Apoie a barra sobre os ombros, dê um passo à frente e mantenha o tronco reto.",
        "Desça o joelho de trás até perto do chão e empurre o pé da frente para voltar.",
    ]),
    ("0336", "Avanço com halteres", "quads", "dumbbell", [
        "Segure os halteres ao lado do corpo, dê um passo à frente e mantenha o tronco ereto.",
        "Desça flexionando os dois joelhos até o de trás quase tocar o chão e volte empurrando o pé da frente.",
    ]),
    ("0743", "Hack squat", "quads", "machine", [
        "Apoie as costas no encosto da máquina e os pés na plataforma na largura dos ombros.",
        "Desça flexionando os joelhos até as coxas ficarem paralelas e empurre a plataforma de volta.",
    ]),
    ("0410", "Agachamento búlgaro com halteres", "quads", "dumbbell", [
        "Segure os halteres ao lado do corpo e apoie o peito do pé de trás em um banco atrás de você.",
        "Desça o quadril flexionando o joelho da frente até a coxa ficar paralela ao chão e suba controlando.",
    ]),
    # HAMSTRINGS
    ("0085", "Stiff com barra (RDL)", "hamstrings", "barbell", [
        "Em pé, segure a barra à frente das coxas com os joelhos levemente flexionados.",
        "Leve o quadril para trás descendo a barra rente às pernas até sentir alongar a parte de trás das coxas e suba contraindo os glúteos.",
    ]),
    ("1459", "Stiff com halteres (RDL)", "hamstrings", "dumbbell", [
        "Segure um halter em cada mão à frente das coxas, joelhos levemente flexionados.",
        "Incline o tronco levando o quadril para trás e desça os halteres rente às pernas e retorne.",
    ]),
    ("0586", "Mesa flexora", "hamstrings", "machine", [
        "Deite-se de bruços na mesa com os tornozelos abaixo do rolo e joelhos alinhados ao eixo.",
        "Flexione os joelhos levando os calcanhares aos glúteos e desça devagar.",
    ]),
    ("0599", "Cadeira flexora", "hamstrings", "machine", [
        "Sente-se com o apoio sobre as coxas e os tornozelos por cima do rolo.",
        "Flexione os joelhos puxando o rolo para baixo e retorne controlando.",
    ]),
    ("1757", "Stiff unilateral com halter", "hamstrings", "dumbbell", [
        "Fique em pé sobre uma perna segurando um halter com a mão oposta e o tronco inclinado à frente.",
        "Desça o halter rente à perna de apoio até sentir alongar a parte de trás da coxa e suba controlando.",
    ]),
    # GLUTES
    ("1409", "Elevação pélvica com barra", "glutes", "barbell", [
        "Deite-se de costas no chão com os joelhos flexionados e a barra apoiada no quadril.",
        "Eleve o quadril contraindo os glúteos até o corpo formar uma linha reta e desça controlando.",
    ]),
    ("3562", "Hip thrust com barra", "glutes", "barbell", [
        "Apoie a parte superior das costas no banco e os pés no chão, com a barra sobre o quadril.",
        "Eleve o quadril até os ombros e joelhos ficarem alinhados e desça devagar.",
    ]),
    ("3013", "Ponte de glúteo no chão", "glutes", "bodyweight", [
        "Deite-se de costas com os joelhos flexionados e os pés apoiados no chão.",
        "Eleve o quadril contraindo os glúteos e desça sem encostar totalmente no chão.",
    ]),
    ("0431", "Subida no banco com halteres", "glutes", "dumbbell", [
        "Segure os halteres ao lado do corpo e posicione um pé inteiro sobre um banco ou caixa.",
        "Empurre com a perna de cima para subir, estenda o quadril e desça controlando.",
    ]),
    ("0196", "Pull-through na polia", "glutes", "cable", [
        "Fique de costas para a polia baixa com uma corda entre as pernas, pés afastados.",
        "Leve o quadril para trás descendo o tronco e depois estenda o quadril empurrando com os glúteos.",
    ]),
    ("0549", "Kettlebell swing", "glutes", "kettlebell", [
        "Segure o kettlebell com as duas mãos à frente do corpo, pés afastados na largura dos ombros.",
        "Leve o quadril para trás e impulsione o kettlebell até a altura do peito, usando o quadril para subir.",
    ]),
    # CALVES
    ("0605", "Panturrilha em pé na máquina", "calves", "machine", [
        "Apoie os ombros na máquina e a parte da frente dos pés na plataforma, calcanhares livres.",
        "Eleve os calcanhares o máximo que puder e desça devagar até alongar a panturrilha.",
    ]),
    ("0594", "Panturrilha sentado na máquina", "calves", "machine", [
        "Sente-se com os joelhos sob o apoio e a parte da frente dos pés na plataforma.",
        "Eleve os calcanhares e desça controlando até o alongamento.",
    ]),
    ("0417", "Panturrilha em pé com halteres", "calves", "dumbbell", [
        "Em pé, segure um halter em cada mão ao lado do corpo, com a parte da frente dos pés sobre um degrau ou peso.",
        "Eleve os calcanhares ao máximo e desça devagar.",
    ]),
    ("1490", "Panturrilha no degrau", "calves", "bodyweight", [
        "Fique na beirada de um degrau com a parte da frente dos pés e os calcanhares no ar.",
        "Eleve os calcanhares o máximo que puder e desça até alongar.",
    ]),
    # ABS
    ("0274", "Abdominal supra no chão", "abs", "bodyweight", [
        "Deite-se de costas com os joelhos flexionados e as mãos na nuca, sem puxar o pescoço.",
        "Tire a parte alta das costas do chão aproximando as costelas da pelve e desça controlando.",
    ]),
    ("0472", "Elevação de pernas na barra", "abs", "bodyweight", [
        "Pendure-se na barra com os braços estendidos e o corpo firme.",
        "Eleve as pernas até a altura do quadril, contraindo o abdômen, e desça devagar.",
    ]),
    ("0212", "Abdominal na polia (joelhos)", "abs", "cable", [
        "Ajoelhe-se de frente para a polia alta segurando a corda ao lado da cabeça.",
        "Flexione o tronco levando os cotovelos em direção aos joelhos e volte controlando.",
    ]),
    ("0857", "Abdominal com roda (ab wheel)", "abs", "abWheel", [
        "Ajoelhe-se segurando a roda abdominal com as duas mãos abaixo dos ombros.",
        "Deslize a roda à frente mantendo o abdômen firme e volte puxando com o abdômen.",
    ]),
    ("0687", "Abdominal russo (russian twist)", "abs", "bodyweight", [
        "Sente-se com os joelhos flexionados, tronco levemente inclinado atrás e mãos juntas à frente.",
        "Gire o tronco para um lado e para o outro controlando o movimento.",
    ]),
    ("0276", "Dead bug", "abs", "bodyweight", [
        "Deite-se de costas com os braços estendidos para cima e as pernas na vertical com joelhos a 90°.",
        "Estenda um braço e a perna oposta até perto do chão, volte e alterne os lados mantendo a lombar apoiada.",
    ]),
    ("1452", "Abdominal na máquina", "abs", "machine", [
        "Sente-se com as costas apoiadas e os pés presos, segurando as alças sobre os ombros.",
        "Flexione o tronco à frente aproximando o peito do abdômen e volte controlando.",
    ]),
]


def download(url: str, dest: str) -> None:
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "treino-catalog-builder"})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
        f.write(r.read())


def main() -> None:
    if not os.path.exists(DATASET):
        sys.exit(f"Dataset not found at {DATASET}; set EXERCISES_DATASET")
    dataset = {x["id"]: x for x in json.load(open(DATASET))}
    gif_dir = os.path.join(ROOT, "public", "exercises", "gif")
    thumb_dir = os.path.join(ROOT, "public", "exercises", "thumb")
    os.makedirs(gif_dir, exist_ok=True)
    os.makedirs(thumb_dir, exist_ok=True)

    exercises = []
    for ex_id, name, muscle, equipment, steps in CATALOG:
        src = dataset.get(ex_id)
        if src is None:
            sys.exit(f"Unknown exercise id {ex_id}")
        download(RAW + src["gif_url"], os.path.join(gif_dir, f"{ex_id}.gif"))
        download(RAW + src["image"], os.path.join(thumb_dir, f"{ex_id}.jpg"))
        exercises.append({
            "id": ex_id,
            "name": name,
            "muscle": muscle,
            "equipment": equipment,
            "gif": f"/exercises/gif/{ex_id}.gif",
            "thumb": f"/exercises/thumb/{ex_id}.jpg",
            "steps": steps,
        })

    out = {
        "meta": {
            "source": "hasaneyldrm/exercises-dataset (ExerciseDB V1 data)",
            "mediaAttribution": "© Gym visual — https://gymvisual.com/",
            "note": "Protótipo: mídia 180x180 de prévia, não licenciada para publicação.",
        },
        "exercises": exercises,
    }
    dest = os.path.join(ROOT, "src", "data", "catalog.json")
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f"Wrote {len(exercises)} exercises -> {dest}")


if __name__ == "__main__":
    main()
