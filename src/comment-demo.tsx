import {
  Comment,
  CommentAvatar,
  CommentAvatarBadge,
  CommentAvatarImage,
  CommentBody,
  CommentContent,
  CommentFooter,
  CommentHeader,
  CommentHeaderItem,
  CommentHeaderItemGroup,
  CommentMain,
  CommentMessageContent,
  CommentMessageMedia,
  CommentMessageText,
  CommentReplyItem,
  CommentReplyList,
  CommentReplyToggle,
  CommentSide,
} from "@/components/comment/ui";
import { commentMap, rootCommentIds } from "@/data/comment.data";
import type { DeltaUiComment } from "@/data/commentdata.type";
import { formatCommentTime, getAvatar } from "@/lib/utils";
import { Ellipsis, MessageCircle, ThumbsUp } from "lucide-react";
import { useState } from "react";
const CommentDemo = () => {
  const [collapsedRepliesId, setCollapsedReplies] = useState<Set<string>>(
    new Set(),
  );
  function handleCollapse(commentId: string) {
    setCollapsedReplies((prev) => {
      const next = new Set<string>(prev);
      if (next.has(commentId)) {
        next.delete(commentId);
      } else {
        next.add(commentId);
      }
      return next;
    });
  }
  return (
    <div className="container mx-auto max-w-xl flex items-center justify-center h-screen px-2">
      <div className="w-full overflow-y-auto h-screen pb-20 pt-10 scrollbar-thin">
        {rootCommentIds.map((commentId) => {
          const comment = commentMap.get(commentId);
          if (!comment) return null;
          return (
            <Comment key={comment.commentId} className="pb-1">
              <CommentMain>
                <CommentContent data-comment-id={comment.commentId}>
                  <CommentSide>
                    <CommentAvatar className="bg-blue-500 ">
                      <CommentAvatarImage
                        src={comment.user.avatar}
                        alt={comment.user.name}
                      />
                    </CommentAvatar>
                  </CommentSide>
                  <CommentBody>
                    <CommentHeader>
                      <CommentHeaderItemGroup>
                        <CommentHeaderItem>
                          <h3 className="text-sm text-primary font-semibold whitespace-nowrap">
                            {comment.user.name}
                          </h3>
                          <a className="text-accent/90 font-medium cursor-pointer hover:text-primary truncate">
                            @{comment.user.name}
                          </a>
                          <span className="text-accent/90">&bull;</span>
                          <span className="text-accent/90 whitespace-nowrap">
                            {formatCommentTime(comment.createdAt.toISOString())}
                          </span>
                        </CommentHeaderItem>
                        {comment.user.role && (
                          <span className="font-medium text-accent/90">
                            {comment.user.role}
                          </span>
                        )}
                      </CommentHeaderItemGroup>

                      <CommentHeaderItem className="shrink-0">
                        <Ellipsis
                          aria-label="more action"
                          className="size-4 cursor-pointer text-accent/85 hover:text-primary"
                        />
                      </CommentHeaderItem>
                    </CommentHeader>
                    <CommentMessageContent>
                      <CommentMessageText>
                        <p className="w-full min-w-0">{comment.content}</p>
                        <button
                          role="readmore text"
                          className="text-accent/90 w-max max-w-full h-max p-0 text-xs! flex items-baseline"
                        ></button>
                      </CommentMessageText>
                    </CommentMessageContent>
                    <CommentFooter className="*:hover:cursor-pointer [&_button]:gap-x-1 [&_button]:text-accent/80">
                      <button
                        data-item="reply"
                        className="text-accent/90 w-max max-w-full h-max p-0 text-sm flex items-center leading-none"
                      >
                        <MessageCircle className="size-4" />
                        <span className="hidden lg:block">Reply</span>
                      </button>
                      <button
                        data-item="like"
                        className="text-accent/90 w-max max-w-full h-max p-0 text-sm flex items-center leading-none"
                      >
                        <ThumbsUp className="size-4" />
                        24
                      </button>
                      <button className="bg-transparent flex items-center">
                        <CommentAvatar className="bg-purple-400">
                          <CommentAvatarImage
                            src={getAvatar("olivia-rhye")}
                            alt="olivia"
                          />
                          <CommentAvatarBadge>❤️</CommentAvatarBadge>
                        </CommentAvatar>
                      </button>
                    </CommentFooter>
                  </CommentBody>
                </CommentContent>
              </CommentMain>
              {comment.replies.length > 0 && (
                <CommentReplyList>
                  {!collapsedRepliesId.has(commentId) &&
                    comment.replies.map((replyId) =>
                      renderReplies(
                        replyId,
                        collapsedRepliesId,
                        handleCollapse,
                      ),
                    )}
                </CommentReplyList>
              )}
              {comment.replies.length > 0 && (
                <CommentReplyToggle
                  onClick={() => handleCollapse(comment.commentId)}
                >
                  {collapsedRepliesId.has(comment.commentId)
                    ? "Show replies"
                    : "Hide replies"}
                </CommentReplyToggle>
              )}
            </Comment>
          );
        })}
      </div>
    </div>
  );
};

function renderReplies(
  commentId: string,
  collapsedRepliesId: Set<string>,
  handleCollapse: (commentId: string) => void,
) {
  const comment: DeltaUiComment | undefined = commentMap.get(commentId);
  if (!comment) return null;
  return (
    <CommentReplyItem key={comment.commentId}>
      <CommentContent data-comment-id={comment.commentId}>
        <CommentSide>
          <CommentAvatar className="bg-blue-500 ">
            <CommentAvatarImage
              src={comment.user.avatar}
              alt={comment.user.name}
            />
          </CommentAvatar>
        </CommentSide>
        <CommentBody>
          <CommentHeader>
            <CommentHeaderItemGroup>
              <CommentHeaderItem>
                <h3 className="text-sm text-primary font-semibold whitespace-nowrap">
                  {comment.user.name}
                </h3>
                <a className="text-accent/90 font-medium cursor-pointer hover:text-primary truncate">
                  @{comment.user.name}
                </a>
                <span className="text-accent/90">&bull;</span>
                <span className="text-accent/90 whitespace-nowrap">
                  {formatCommentTime(comment.createdAt.toISOString())}
                </span>
              </CommentHeaderItem>
              {comment.user.role && (
                <span className="font-medium text-accent/90">
                  {comment.user.role}
                </span>
              )}
            </CommentHeaderItemGroup>
            <CommentHeaderItem className="shrink-0">
              <Ellipsis
                aria-label="more action"
                className="size-4 cursor-pointer text-accent/85 hover:text-primary"
              />
            </CommentHeaderItem>
          </CommentHeader>
          <CommentMessageContent>
            <CommentMessageMedia src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWxuanVzc2pkaHduMHFuM2hud2JpdnBmNjA4dzh6Z3FtMDVjeW1sNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2D8g2rXcWx1DO/giphy.gif" />
            <CommentMessageText>
              <p className="w-full min-w-0">{comment.content}</p>
              <button
                role="readmore text"
                className="text-accent/90 w-max max-w-full h-max p-0 text-xs! flex items-baseline"
              ></button>
            </CommentMessageText>
          </CommentMessageContent>
          <CommentFooter className="[&_button]:gap-x-1 [&_button]:text-accent/80">
            <button
              data-item="reply"
              className="text-accent/90 w-max max-w-full h-max p-0 text-sm flex items-center leading-none"
            >
              <MessageCircle className="size-4" />
              <span className="hidden lg:block">Reply</span>
            </button>
            <button
              data-item="like"
              className="text-accent/90 w-max max-w-full h-max p-0 text-sm flex items-center leading-none"
            >
              <ThumbsUp className="size-4" />
              24
            </button>
            <button className="bg-transparent flex items-center">
              <CommentAvatar className="bg-purple-400">
                <CommentAvatarImage
                  src={getAvatar("olivia-rhye")}
                  alt="olivia"
                />
                <CommentAvatarBadge>❤️</CommentAvatarBadge>
              </CommentAvatar>
            </button>
          </CommentFooter>
        </CommentBody>
      </CommentContent>
      {comment.replies.length > 0 && (
        <CommentReplyList>
          {!collapsedRepliesId.has(commentId) &&
            comment.replies.map((replyId) =>
              renderReplies(replyId, collapsedRepliesId, handleCollapse),
            )}
        </CommentReplyList>
      )}
      {comment.replies.length > 0 && (
        <CommentReplyToggle onClick={() => handleCollapse(comment.commentId)}>
          {collapsedRepliesId.has(comment.commentId)
            ? "Show replies"
            : "Hide replies"}
        </CommentReplyToggle>
      )}
    </CommentReplyItem>
  );
}
export default CommentDemo;
