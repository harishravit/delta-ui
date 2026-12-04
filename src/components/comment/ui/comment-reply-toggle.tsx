import { useThreadLine } from "@/components/comment/context/useThreadLine";
import CommentThreadLine from "@/components/comment/ui/comment-threadline";
import { Button } from "@/components/shadcn-ui/button";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithRef } from "react";

const CommentReplyToggle = ({
  className,
  disableThreadBend = false,
  disableThreadVerticle = false,
  ...props
}: ComponentPropsWithRef<"button"> & {
  disableThreadBend?: boolean;
  disableThreadVerticle?: boolean;
}) => {
  const { disableBend, disableThreads } = useThreadLine();
  const hideBend = disableBend || disableThreadBend;
  const hideVertical = disableThreadVerticle;

  return (
    <div
      data-slot="comment-reply-toggle"
      aria-disabled={disableThreads}
      role="comment-reply-toggle-container"
      className={cn(
        "relative grid h-max w-full grid-cols-[auto_1fr] grid-rows-1 justify-start",
        disableThreads && "hidden",
      )}
    >
      <CommentThreadLine
        className={cn(
          "grid-rows-1 h-full",
          hideBend && "[&>[data-slot=comment-rail]]:hidden",
          hideVertical && "[&>[data-thread=vertical]]:hidden",
          hideBend && "[&>[data-thread=bend]]:hidden",
          "[&>[data-thread]:not([data-thread=bend])]:hidden",
          "[&>[data-slot=comment-rail]]:h-[calc(var(--comment-thread-bend-center)+8px)]",
        )}
        varients="reply"
      />
      <Button
        className={cn(
          "*:cursor-pointer w-fit  mt-[calc(var(--comment-avatar-border)*2)] pl-0 inline-flex items-center gap-x-1 whitespace-nowrap rounded-full p-0 text-sm text-accent/80 hover:text-primary",
          hideBend && "mt-0 pl-0 -ml-8",
          className,
        )}
        {...props}
        >
        <span className="flex items-center gap-x-1 h-full first-letter:uppercase">{props.children}</span>
      </Button>
    </div>
  );
};

export default CommentReplyToggle;
