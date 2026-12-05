import { InMemoryStorage } from '../core/storage/storage.port';
import type { PrismaService } from '../prisma/prisma.service';
import { AssetService } from './asset.service';

describe('NPC showcase asset index', () => {
  const key = 'assets/npc-showcase/current.json';
  const revision = 'bdc937b4968eed785220';
  let storage: InMemoryStorage;
  let assets: AssetService;

  beforeEach(() => {
    storage = new InMemoryStorage();
    assets = new AssetService({} as PrismaService, storage);
  });

  it('signs the body and face paths for the selected revision', async () => {
    const files = ['XIII/body_company.png', 'XIII/face/suy_nghi.png'];
    await storage.put(
      key,
      Buffer.from(JSON.stringify({ revision, files })),
      'application/json',
    );

    await expect(assets.listNpcShowcase()).resolves.toEqual({
      assets: Object.fromEntries(
        files.map((file) => [
          file,
          `memory://assets/npc-showcase/${revision}/${file}`,
        ]),
      ),
    });
  });

  it('rejects paths outside the NPC image catalog before signing any links', async () => {
    const sign = jest.spyOn(storage, 'signedUrl');
    await storage.put(
      key,
      Buffer.from(JSON.stringify({ revision, files: ['IV/../avatar.png'] })),
      'application/json',
    );

    await expect(assets.listNpcShowcase()).rejects.toMatchObject({
      code: 'NPC_SHOWCASE_UNAVAILABLE',
    });
    expect(sign).not.toHaveBeenCalled();
  });

  it('reports an unavailable carousel when the index has not been uploaded', async () => {
    await expect(assets.listNpcShowcase()).rejects.toMatchObject({
      code: 'NPC_SHOWCASE_UNAVAILABLE',
    });
  });
});
