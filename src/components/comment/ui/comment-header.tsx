import { cn } from "@/lib/utils";
import type { ComponentPropsWithRef } from "react";
const CommentHeader = ({
  className,
  ...props
}: ComponentPropsWithRef<"div">) => {
  return (
    <div
      role="comment header"
      className={cn("flex justify-between items-center flex-1 min-w-0 pt-0.5", className)}
      data-slot="comment-header"
      {...props}
    />
  );
};

export default CommentHeader;
