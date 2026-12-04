import CommentThreadLine from "@/components/comment/ui/comment-threadline";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithRef } from "react";
const CommentReplyItem = ({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) => {
  return (
    <div
      role="comment reply item"
      data-slot="comment-reply-item"
      className={cn("grid min-w-0 grid-cols-[auto_minmax(0,1fr)]", className)}
      {...props}
    >
      <CommentThreadLine varients="reply" />
      <div data-slot="comment-reply-render" className="min-w-0 w-full">
        {children}
      </div>
    </div>
  );
};
export default CommentReplyItem;
