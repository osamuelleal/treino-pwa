import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

interface SheetContentProps
  extends Omit<React.ComponentProps<typeof DialogPrimitive.Content>, 'title'> {
  title: React.ReactNode;
  description?: string;
  hideClose?: boolean;
  titleClassName?: string;
}

function SheetContent({
  title,
  description,
  children,
  className,
  hideClose = false,
  titleClassName,
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="overlay-anim fixed inset-0 z-50 bg-black/70 backdrop-blur-[3px]" />
      <DialogPrimitive.Content
        className={cn(
          'sheet-content fixed bottom-0 left-1/2 z-50 flex max-h-[88dvh] w-full max-w-[480px] -translate-x-1/2 flex-col rounded-t-[28px] border border-b-0 border-border bg-card text-foreground shadow-[0_-20px_60px_rgba(0,0,0,0.55)] outline-none',
          className,
        )}
        {...props}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-white/15" />
        <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-3">
          <div className="min-w-0">
            <DialogPrimitive.Title
              className={cn('text-lg font-bold tracking-tight text-foreground', titleClassName)}
            >
              {title}
            </DialogPrimitive.Title>
            <DialogPrimitive.Description
              className={description ? 'mt-1 text-sm text-muted-foreground' : 'sr-only'}
            >
              {description ?? (typeof title === 'string' ? title : 'Opções')}
            </DialogPrimitive.Description>
          </div>
          {!hideClose ? (
            <DialogPrimitive.Close
              aria-label="Fechar"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </DialogPrimitive.Close>
          ) : null}
        </div>
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export { Sheet, SheetTrigger, SheetClose, SheetContent };
