import { assert, describe, expect, it } from 'vitest';
import {
  TOON_CHARACTERS,
  castCharacters,
  characterArt,
  characterFace,
  pickCharacterArt,
} from './toon';

const lead = TOON_CHARACTERS.lead;
const relations = TOON_CHARACTERS.relations;

describe('pickCharacterArt', () => {
  const art = {
    '../assets/toon/char-lead-lo_lang.webp': '/lead-lo-lang.webp',
    '../assets/toon/char-relations-kho_chiu.webp': '/relations-kho-chiu.webp',
  };

  it('uses the variant for that speaker and expression when the file exists', () => {
    expect(pickCharacterArt(art, lead, 'lo_lang')).toBe('/lead-lo-lang.webp');
    expect(pickCharacterArt(art, relations, 'kho_chiu')).toBe(
      '/relations-kho-chiu.webp',
    );
  });

  it('falls back to the base image when the variant is missing', () => {
    expect(pickCharacterArt(art, lead, 'vui')).toBe(lead.src);
    expect(pickCharacterArt(art, relations, 'lo_lang')).toBe(relations.src);
  });

  it('falls back to the base image without an expression', () => {
    expect(pickCharacterArt(art, lead)).toBe(lead.src);
    expect(pickCharacterArt(art, lead, null)).toBe(lead.src);
  });

  it('never throws with an empty art map', () => {
    expect(pickCharacterArt({}, lead, 'lo_lang')).toBe(lead.src);
  });
});

describe('characterArt', () => {
  it('picks up variant files dropped into assets/toon', () => {
    expect(characterArt(lead, 'lo_lang')).toContain('char-lead-lo_lang');
    expect(characterArt(relations, 'kho_chiu')).toContain(
      'char-relations-kho_chiu',
    );
  });

  it('keeps the base image for expressions without a file', () => {
    expect(characterArt(lead, 'buon')).toBe(lead.src);
    expect(characterArt(lead, undefined)).toBe(lead.src);
    expect(characterArt(TOON_CHARACTERS.designer, 'lo_lang')).toBe(
      TOON_CHARACTERS.designer.src,
    );
  });
});

describe('castCharacters', () => {
  it('maps An to the lead art and Linh to the relations art', () => {
    const looks = castCharacters([
      { slot: 'mentor', name: 'Anh An', relation: 'Trưởng nhóm Back-end' },
      { slot: 'support', name: 'Chị Linh', relation: 'Trưởng nhóm CS' },
    ]);
    expect(looks.get('mentor')?.id).toBe('lead');
    expect(looks.get('support')?.id).toBe('relations');
  });
});

it('uses the official cast artwork for the Backend L3 shift', () => {
  const looks = castCharacters(
    [
      { slot: 'mentor', name: 'anh Sang', relation: 'Trưởng nhóm Back-end' },
      { slot: 'support', name: 'chị Lam', relation: 'Chăm sóc khách hàng' },
      { slot: 'ops', name: 'chị Thảo', relation: 'Vận hành khách sỉ' },
      { slot: 'peer', name: 'Duy', relation: 'Kỹ sư Back-end cùng team' },
    ],
    'SWE_BACKEND.L3.m2',
  );
  const sang = looks.get('mentor');
  const lam = looks.get('support');
  const thao = looks.get('ops');
  const duy = looks.get('peer');
  assert(sang);
  assert(lam);
  assert(thao);
  assert(duy);
  expect(sang.portrait).toContain('/XVIII/avatar.png');
  expect(lam.portrait).toContain('/XIV/avatar.png');
  expect(thao.portrait).toContain('/XX/avatar.png');
  expect(duy.id).toBe('engineer');
  expect(characterFace(sang, 'suy_nghi')).toContain('/XVIII/face/suy_nghi.png');
  expect(characterFace(lam, 'unknown')).toContain('/XIV/face/binh_thuong.png');
  expect(characterFace(thao, 'vui')).toContain('/XX/face/binh_thuong.png');
});
