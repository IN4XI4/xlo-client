import MarkdownRenderer from "../MardownRenderer";
import { BlockContainer } from "./BlockContainer";
import { AudioPlayer } from "../audio/AudioPlayer";
import { EMPTY_CONTENT } from "../../globals";


const AudioContent = ({ children, additionalClass, color, audio }) => (
  <div
    className={`flex-grow p-4 bg-gray-50 shadow rounded-2xl border-[4px] ${additionalClass || ''}`}
    style={{ borderColor: color || "#3DB1FF" }}
  >
    <AudioPlayer src={audio} className="w-full sm:max-w-md mx-auto" />
    {children && (
      <div className="pt-3">
        <MarkdownRenderer content={children} />
      </div>
    )}
  </div>
);


export function AudioBlock({ content, audio, color, user_has_liked, user_has_recalled, onLikeClick, isAuthenticated, block_id,
  onRecallUpdate, isPreview = false, isRecall = false }) {
  const hasLiked = user_has_liked !== false;
  const trimmedContent = content?.trim();
  const visibleContent = trimmedContent && trimmedContent !== EMPTY_CONTENT ? content : '';

  return (
    <div>
      <BlockContainer color={color}
        hasLiked={hasLiked}
        userHasRecalled={user_has_recalled}
        onLikeClick={onLikeClick}
        isAuthenticated={isAuthenticated}
        block_id={block_id}
        audio={audio}
        isPreview={isPreview}
        isRecall={isRecall}
        onRecallUpdate={onRecallUpdate}
        content={visibleContent}
        CustomContent={AudioContent}>
        {visibleContent}
      </BlockContainer>
    </div>
  )
}
