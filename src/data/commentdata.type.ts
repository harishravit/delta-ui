export interface IComment<TContent = string> {
  commentId: string;
  parentId: string | null;
  postId: string;
  content: TContent;
  user: { name: string; role?: string; avatar: string };
  createdAt: Date;
  commentCreatorId: string;
  replies: string[];
}

export type DeltaUiComment = IComment;
export type DeltaUiCommentMap = Map<string, DeltaUiComment>;
