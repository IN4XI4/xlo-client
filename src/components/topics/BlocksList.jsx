import React, { useEffect, useRef, useState } from 'react'

import { MonsterBlock } from '../blocks/MonsterBlock';
import { MentorBlock } from '../blocks/MentorBlock';
import { QuoteBlock } from '../blocks/QuoteBlock';
import { StandardBlock } from '../blocks/StandardBlock';
import { HeroBlock } from '../blocks/HeroBlock';
import { HighlightBlock } from '../blocks/HighlightBlock';
import { TestimonialBlock } from '../blocks/TestimonialBlock';
import { WonderBlock } from '../blocks/WonderBlock';
import { FactBlock } from '../blocks/FactBlock';
import { deleteLike, getBlocksByCard, likeSomething } from '../../api/blog.api';
import { getUserAvatar } from '../../api/avatar.api';
import { FlashcardBlock } from '../blocks/FlashcardBlock';
import { ReflectionBlock } from '../blocks/ReflectionBlock';
import { QuestionBlock } from '../blocks/QuestionBlock';
import { IllustrationBlock } from '../blocks/IllustrationBlock';
import { MultiChoiceQuestionBlock } from '../blocks/MultiChoiceQuestionBlock';
import { AudioBlock } from '../blocks/AudioBlock';

function getBlockComponent(block, card, handleLikeClick, isAuthenticated, onRecallUpdate, ownerAvatar) {
  const commonProps = {
    content: block.content,
    block_id: block.id,
    image: block.image,
    user_has_liked: block.user_has_liked,
    user_has_recalled: block.user_has_recalled,
    onLikeClick: () => handleLikeClick(block.id, block.user_has_liked),
    isAuthenticated,
    onRecallUpdate
  };

  switch (block.block_type_name.toLowerCase()) {
    case 'monster':
      return <MonsterBlock {...commonProps}
        color={card.soft_skill_color}
        monster_image={card.soft_skill_monster_picture}
        monster_name={card.soft_skill_monster_name}
        monster_profile={card.soft_skill_monster_profile}
        soft_skill_name={card.soft_skill_name}
        soft_skill_description={card.soft_skill_description}
        soft_skill_logo={card.soft_skill_logo} />;
    case 'mentor':
      return <MentorBlock {...commonProps}
        color={card.mentor_color}
        mentor_image={card.mentor_picture}
        mentor_name={card.mentor_name}
        mentor_job={card.mentor_job}
        mentor_profile={card.mentor_profile} />;
    case 'hero':
      return <HeroBlock {...commonProps} color={card.soft_skill_color} avatar={ownerAvatar} />;
    case 'quote':
      return (<QuoteBlock
        {...commonProps} color={card.soft_skill_color} authorName={block.quoted_by} authorPicture={block.image_2}
      />)
        ;
    case 'highlight':
      return <HighlightBlock {...commonProps} color={card.soft_skill_color} />;
    case 'illustration':
      return <IllustrationBlock {...commonProps} color={card.soft_skill_color}/>;
    case 'audio':
      return <AudioBlock {...commonProps} audio={block.audio} color={card.soft_skill_color}/>;
    case 'testimonial':
      return <TestimonialBlock {...commonProps} blockColor={block.block_color_string} />;
    case 'wonder':
      return <WonderBlock {...commonProps} blockTitle={block.title}/>;
    case 'question':
      return <QuestionBlock {...commonProps} blockOptions={block.options} color={card.soft_skill_color}/>;
    case 'multichoice':
      return <MultiChoiceQuestionBlock {...commonProps} blockOptions={block.options} color={card.soft_skill_color}/>;
    case 'fact':
      return <FactBlock {...commonProps} contentClass={block.content_class} color={card.soft_skill_color} content2={block.content_2}/>;
    case 'flashcard':
      return <FlashcardBlock {...commonProps} color={card.soft_skill_color} content2={block.content_2} image2={block.image_2}/>;
    case 'reflection':
      return <ReflectionBlock {...commonProps} color={card.soft_skill_color} content2={block.content_2} image2={block.image_2}/>;
    default:
      return <StandardBlock {...commonProps} color={card.soft_skill_color} />;
  }
}

export function BlocksList({ card, blockContentTypeId, ownerId = null }) {
  const [blocks, setBlocks] = useState([]);
  const [error, setError] = useState(null);
  const [ownerAvatar, setOwnerAvatar] = useState(null);
  const isAuthenticated = Boolean(localStorage.getItem('token'));
  const lastOwnerIdRef = useRef(null);

  useEffect(() => {
    if (card) {
      loadBlocks(card);
    }
  }, [card]);

  async function loadBlocks(card) {
    try {
      const res = await getBlocksByCard(card.id);
      setBlocks(res.data.results);
      if (ownerId !== lastOwnerIdRef.current) {
        lastOwnerIdRef.current = ownerId;
        setOwnerAvatar(null);
        if (ownerId && isAuthenticated) {
          const hasHeroBlock = res.data.results.some(b => b.block_type_name?.toLowerCase() === 'hero');
          if (hasHeroBlock) {
            loadOwnerAvatar();
          }
        }
      }
    } catch (error) {
      setError(error);
    }
  }

  async function loadOwnerAvatar() {
    try {
      const res = await getUserAvatar(ownerId);
      setOwnerAvatar(res.data);
    } catch (error) {
      console.error('Error loading owner avatar', error);
    }
  }

  const handleLikeClick = async (blockId, userHasLiked) => {
    try {
      if (typeof userHasLiked === 'number') {
        await deleteLike(userHasLiked);
        updateBlockLikeState(blockId, false);
      } else {
        const data = {
          liked: true,
          content_type: blockContentTypeId,
          object_id: blockId,
          is_active: true
        };
        const response = await likeSomething(data);
        updateBlockLikeState(blockId, response.data.id);
      }
    } catch (error) {
      console.error("Error processing like/unlike:", error);
    }
  };

  const updateBlockLikeState = (blockId, likeState) => {
    setBlocks(blocks.map(block => {
      if (block.id === blockId) {
        return { ...block, user_has_liked: likeState };
      }
      return block;
    }));
  };

  const handleRecallUpdate = (blockId, recallState, recallLevel, recallId) => {
    setBlocks(blocks.map(block => {
      if (block.id === blockId) {
        return { ...block, user_has_recalled: { recall: recallState, level: recallLevel, recall_id: recallId } };
      }
      return block;
    }));
  };

  return (
    <div className='bg-white rounded-lg p-4 md:p-8 lg:p-12'>
      {blocks.map((block, index) => (
        <React.Fragment key={index}>
          {getBlockComponent(block, card, handleLikeClick, isAuthenticated, handleRecallUpdate, ownerAvatar)}
        </React.Fragment>
      ))}
    </div>
  )
}
