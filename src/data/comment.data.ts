import { getAvatar } from "@/lib/utils";
import type { DeltaUiComment, DeltaUiCommentMap } from "./commentdata.type";

const POST_ID = crypto.randomUUID();

type User = DeltaUiComment["user"] & { id: string };

const createUser = (
  name: string,
  role?: string,
  id: string = crypto.randomUUID(),
): User => ({
  id,
  name,
  role,
  avatar: getAvatar(name),
});

const users = {
  harish: createUser("Harish Ravi", "Author of @Delta-ui", "HARISH_14"),
  olivia: createUser("Olivia Martin"),
  liam: createUser("Liam Chen"),
  sofia: createUser("Sofia Rossi"),
  noah: createUser("Noah Williams"),
  aisha: createUser("Aisha Khan"),
  ethan: createUser("Ethan Brooks"),
  mia: createUser("Mia Johnson"),
  lucas: createUser("Lucas Silva"),
  harishK: createUser("Harish Kumar", undefined, "HARISH_1406"),
};

export const commentMap: DeltaUiCommentMap = new Map<string, DeltaUiComment>();
const createComment = (
  { id: userId, ...user }: User,
  content: string,
  replyIds: string[] = [],
): string => {
  const commentId = crypto.randomUUID();

  for (const replyId of replyIds) {
    const reply = commentMap.get(replyId);
    if (reply) reply.parentId = commentId;
  }

  commentMap.set(commentId, {
    commentId,
    parentId: null,
    postId: POST_ID,
    content,
    user,
    createdAt: new Date(),
    commentCreatorId: userId,
    replies: replyIds,
  });

  return commentId;
};
export const rootCommentIds: string[] = [
  createComment(
    users.harish,
    "I really like this design! The overall layout feels clean and intuitive.",
    [
      createComment(
        users.olivia,
        "Agreed, the spacing between threads makes it easy to follow.",
        [
          createComment(
            users.harish,
            "Thanks! The thread line took a few iterations to get right.",
          ),
          createComment(
            users.harishK,
            "Worth it, it looks great on mobile too.",
          ),
        ],
      ),
      createComment(
        users.sofia,
        "Would love to see a dark mode variant as well.",
      ),
    ],
  ),
  createComment(
    users.noah,
    "Is this component compatible with the shadcn registry?",
  ),
  createComment(
    users.aisha,
    "The reply toggle animation is really smooth. Nice work!",
    [createComment(users.harishK, "Same here, it feels very native.")],
  ),
  createComment(users.mia, "Bookmarking this for my next project."),
  createComment(
    users.lucas,
    "Could you add support for image attachments in replies?",
    [
      createComment(
        users.harish,
        "CommentMessageMedia already handles that, check the docs.",
        [createComment(users.lucas, "Oh nice, missed that. Thanks!")],
      ),
    ],
  ),
];
