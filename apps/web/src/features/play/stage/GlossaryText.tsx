import type { SceneView } from '../../../api/types';

export function GlossaryText({
  text,
  visible = text.length,
}: {
  text: string;
  glossary?: SceneView['glossary'];
  visible?: number;
}) {
  return text.slice(0, visible);
}
