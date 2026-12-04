import { cn } from "@/lib/utils";
import { type ComponentPropsWithRef } from "react";
type CommentMessageTextProps = { render?: () => React.ReactNode };
const CommentMessageText = ({
  className,
  children,
  render,
  ...props
}: ComponentPropsWithRef<"div"> & CommentMessageTextProps) => {
  return (
    <div
      className={cn(
        "w-full min-w-0 max-w-full pe-2 @md:pe-0 text-left whitespace-pre-line break-words [overflow-wrap:anywhere] hyphens-auto *:text-xs/relaxed @xs:*:text-sm/relaxed @2xl:*:text-base/relaxed",
        className,
      )}
      role="comment message text"
      data-slot="comment-message"
      {...props}
    >
      {children}
      {render?.()}
    </div>
  );
};
export default CommentMessageText;
