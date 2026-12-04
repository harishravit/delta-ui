import { cn } from "cn";
import type { ComponentPropsWithRef } from "react";

const CommentReplyList = ({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) => {
  return (
    <div
      data-slot="comment-reply-list"
      role="comment reply list"
      className={cn(
        "relative flex w-full flex-1 flex-col min-w-0 **:data-[slot=comment-side]:pt-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};
export default CommentReplyList;
