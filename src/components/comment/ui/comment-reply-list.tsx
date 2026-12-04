import { cn } from "@/lib/utils";
import { type ComponentPropsWithRef } from "react";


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
          "relative col-span-full flex w-full min-w-0 flex-col **:data-[slot=comment-side]:pt-2",
          className,
        )}
        {...props}
      >
        {children}
      </div>
  );
};
export default CommentReplyList;
