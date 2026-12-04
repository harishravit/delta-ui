import { cn } from "@/lib/utils";
import type { ComponentPropsWithRef } from "react";

const CommentHeaderItem = ({ className, ...props }: ComponentPropsWithRef<"div">) => {
  return (
    <div
      className={cn("inline-flex flex-nowrap  gap-x-1 items-center min-w-0", className)}
      role="comment header item"
      data-slot="comment-item"
      {...props}
    />
  );
};

export default CommentHeaderItem;
