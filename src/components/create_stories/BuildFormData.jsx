import { EMPTY_CONTENT } from '../../globals';

export function BuildFormData(data, setSubmitMessage, setIsSubmitError, setIsLoading, topicId = null) {

  function appendIfNotNull(formData, key, value) {
    if (value !== null && value !== undefined && value !== "undefined" && value !== "null") {
      formData.append(key, value);
    }
  }

  function appendFile(formData, key, value) {
    if (!value) return;
    if (typeof value === 'string' || value instanceof File) {
      formData.append(key, value);
    } else if (Array.isArray(value) && value.length > 0) {
      formData.append(key, value[0]);
    } else {
      console.warn(`Unexpected format for ${key}:`, value);
    }
  }

  const isAudioBlock = (block) => Number(block.blockType) === 15;

  if (!data || !data.cards) {
    console.error("Data or data.cards is undefined or null.");
    return;
  }
  let allValid = true;

  for (let cardIndex = 0; cardIndex < data.cards.length; cardIndex++) {
    const card = data.cards[cardIndex];
    for (let blockIndex = 0; blockIndex < card.blocks.length; blockIndex++) {
      const block = card.blocks[blockIndex];
      const hasRequiredData = isAudioBlock(block) ? block.audio : block.content;
      if (!block.blockType || !hasRequiredData) {
        allValid = false;
      }
    }
  }
  if (!allValid) {
    setSubmitMessage('Please check all cards and blocks. Some of them have incomplete information.');
    setIsSubmitError(true);
    return;
  }

  setIsLoading(true);
  const formData = new FormData();

  formData.append('title', data.title);
  appendIfNotNull(formData, 'subtitle', data.subtitle);
  formData.append('is_private', data.is_private);
  formData.append('free_access', data.free_access);
  appendIfNotNull(formData, 'life_moments', data.life_moments);
  appendIfNotNull(formData, 'story_identities', data.story_identities);
  appendIfNotNull(formData, 'difficulty_level', data.difficulty_level);
  appendIfNotNull(formData, 'language', data.language);
  if (topicId) {
    formData.append('topic', topicId);
  }
  if (data.image !== null) {
    formData.append("image", data.image);
  }

  const spaces = Array.isArray(data.spaces) ? data.spaces : [];
  if (spaces.length > 0) {
    formData.append('spaces', spaces.join(','));
  }

  let globalMentorValue = data.globalMentor;
  if (data.globalMentor && typeof data.globalMentor === 'object' && 'id' in data.globalMentor) {
    globalMentorValue = data.globalMentor.id;
  }

  let globalSoftSkillValue = data.globalSoftSkill;
  if (data.globalSoftSkill && typeof data.globalSoftSkill === 'object' && 'id' in data.globalSoftSkill) {
    globalSoftSkillValue = data.globalSoftSkill.id;
  }

  data.cards.forEach((card, cardIndex) => {
    const cardPrefix = `cards[${cardIndex}]`;

    formData.append(`${cardPrefix}.cardTitle`, card.cardTitle);
    formData.append(`${cardPrefix}.selectedSoftSkill`, globalSoftSkillValue);
    formData.append(`${cardPrefix}.selectedMentor`, globalMentorValue);
    if (!topicId && card.id) {
      formData.append(`${cardPrefix}.id`, card.id);
    }

    card.blocks.forEach((block, blockIndex) => {

      const blockPrefix = `${cardPrefix}.blocks[${blockIndex}]`;
      const isAudio = isAudioBlock(block);
      const content = isAudio && !block.content?.trim() ? EMPTY_CONTENT : block.content;
      formData.append(`${blockPrefix}.content`, content);
      formData.append(`${blockPrefix}.blockType`, Number(block.blockType));
      formData.append(`${blockPrefix}.order`, blockIndex);
      appendIfNotNull(formData, `${blockPrefix}.quoted_by`, block.quoted_by);
      appendIfNotNull(formData, `${blockPrefix}.block_color`, block.block_color);
      appendIfNotNull(formData, `${blockPrefix}.title`, block.title);
      appendIfNotNull(formData, `${blockPrefix}.content_class`, block.content_class);
      appendIfNotNull(formData, `${blockPrefix}.content_2`, block.content_2);
      appendIfNotNull(formData, `${blockPrefix}.options`, JSON.stringify(block.options));
      if (!topicId && block.id) {
        formData.append(`${blockPrefix}.id`, block.id);
      }

      if (isAudio) {
        appendFile(formData, `${blockPrefix}.audio`, block.audio);
      } else {
        appendFile(formData, `${blockPrefix}.image`, block.image);
        appendFile(formData, `${blockPrefix}.image_2`, block.image_2);
      }
    });
  });

  return formData;
}