import { cn } from "cn";
import { createContext, useContext, type ComponentPropsWithRef } from "react";

const CommentReplyListContext = createContext(false);

const CommentReplyList = ({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) => {
  const isNestedReplyList = useContext(CommentReplyListContext);

  if (isNestedReplyList) {
    return null;
  }

  return (
    <CommentReplyListContext.Provider value={true}>
      <div
        data-slot="comment-reply-list"
        role="comment reply list"
        className={cn(
          "relative flex flex-col flex-1 min-w-0 **:data-[slot=comment-side]:pt-2",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </CommentReplyListContext.Provider>
  );
};
export default CommentReplyList;
