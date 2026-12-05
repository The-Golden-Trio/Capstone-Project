import { useState } from 'react';
import { Button, LoadingBlock, PageHeader } from '@datn/ui';
import { staffApi } from '../../api/endpoints';
import { ProblemAlert } from '../../components/ui';
import { useLoad } from '../../hooks/useLoad';
import {
  artwork,
  assetNames,
  expressions,
  npcCatalog,
  outfits,
  type AssetIndex,
} from './catalog';
import './npc-assets.css';

type NpcId = (typeof npcCatalog)[number][0];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/đ/g, 'd');
}

export function NpcAssetShowcasePage() {
  const showcase = useLoad(staffApi.listNpcShowcase, []);

  return (
    <section>
      <PageHeader
        title="Showcase NPC"
        actions={
          <Button
            type="button"
            variant="secondary"
            disabled={showcase.loading}
            onClick={() => void showcase.reload()}
          >
            Tải lại ảnh
          </Button>
        }
      />
      <ProblemAlert error={showcase.error} />
      {showcase.loading && !showcase.data && <LoadingBlock />}
      {showcase.data && (
        <div className="npc-assets">
          <NpcAssetShowcase assets={showcase.data.assets} />
        </div>
      )}
    </section>
  );
}

function NpcAssetShowcase({ assets }: { assets: AssetIndex }) {
  const available = npcCatalog.filter(([id]) =>
    assetNames.some((file) => assets[`${id}/${file}`]),
  );
  const [selected, setSelected] = useState<NpcId>(
    () =>
      available.find(
        ([id]) => id === 'IV' && assets['IV/body_company.png'],
      )?.[0] ??
      available.find(([id]) =>
        outfits.some(([file]) => assets[`${id}/${file}`]),
      )?.[0] ??
      available[0]?.[0] ??
      'IV',
  );
  const [search, setSearch] = useState('');
  const npc = available.find(([id]) => id === selected) ?? available[0];
  const query = normalize(search.trim());
  const candidates = npcCatalog.filter(
    ([id, name, tarot]) =>
      !query || normalize(`${id} ${name} ${tarot}`).includes(query),
  );

  if (!npc) {
    return (
      <div className="npc-assets__empty">Kho ảnh chưa có tệp để hiển thị.</div>
    );
  }

  return (
    <div className="npc-assets__layout">
      <aside className="npc-assets__catalog" aria-label="Danh sách nhân vật">
        <div className="npc-assets__catalog-head">
          <h2>
            Nhân vật{' '}
            <span>
              {available.length}/{npcCatalog.length}
            </span>
          </h2>
          <input
            type="search"
            aria-label="Tìm nhân vật"
            placeholder="Tìm theo tên hoặc mã…"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
          />
        </div>
        <div className="npc-assets__list">
          {candidates.map(([id, name, tarot]) => {
            const avatar = assets[`${id}/avatar.png`];
            const enabled = available.some(
              ([availableId]) => availableId === id,
            );
            return (
              <button
                key={id}
                type="button"
                className="npc-assets__npc"
                aria-pressed={npc[0] === id}
                disabled={!enabled}
                onClick={() => setSelected(id)}
              >
                <span className="npc-assets__thumb">
                  {avatar ? <img src={avatar} alt="" loading="lazy" /> : id}
                </span>
                <span>
                  <strong>{name}</strong>
                  <small>{tarot}</small>
                </span>
                <span className="npc-assets__id">{id}</span>
              </button>
            );
          })}
          {candidates.length === 0 && (
            <p className="npc-assets__no-results">Không tìm thấy nhân vật.</p>
          )}
        </div>
      </aside>
      <NpcAssetPreview key={npc[0]} npc={npc} assets={assets} />
    </div>
  );
}

function NpcAssetPreview({
  npc: [id, name, tarot],
  assets,
}: {
  npc: (typeof npcCatalog)[number];
  assets: AssetIndex;
}) {
  const url = (file: string) => assets[`${id}/${file}`];
  const availableOutfits = outfits.filter(([file]) => url(file));
  const availableFaces = expressions.filter(([file]) => url(file));
  const availableArtwork = artwork.filter(([file]) => url(file));
  const [outfit, setOutfit] = useState<string>(
    () => availableOutfits[0]?.[0] ?? '',
  );
  const [face, setFace] = useState<string>(() => availableFaces[0]?.[0] ?? '');
  const [view, setView] = useState<string>(() =>
    availableOutfits.length || availableFaces.length
      ? 'sprite'
      : (availableArtwork[0]?.[0] ?? 'sprite'),
  );
  const [background, setBackground] = useState('grid');
  const [zoom, setZoom] = useState(false);
  const isSprite = view === 'sprite';
  const shownAssets = isSprite
    ? [outfit, face].filter((file) => url(file))
    : [view].filter((file) => url(file));
  const faceLabel = expressions.find(([file]) => file === face)?.[1];

  return (
    <>
      <section className="npc-assets__preview" aria-label={`Xem trước ${name}`}>
        <div className="npc-assets__preview-head">
          <div>
            <span>
              {id} · {tarot}
            </span>
            <h2>{name}</h2>
          </div>
          <label className="npc-assets__background">
            Nền
            <select
              value={background}
              onChange={(event) => setBackground(event.currentTarget.value)}
            >
              <option value="grid">Ô caro</option>
              <option value="light">Sáng</option>
              <option value="dark">Tối</option>
            </select>
          </label>
        </div>
        <div className={`npc-assets__stage npc-assets__stage--${background}`}>
          {isSprite && (
            <button
              className="npc-assets__zoom"
              type="button"
              aria-pressed={zoom}
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? 'Về khung gốc' : 'Phóng mặt'}
            </button>
          )}
          {isSprite ? (
            <div
              className={`npc-assets__sprite${zoom ? ' npc-assets__sprite--zoom' : ''}`}
            >
              {url(outfit) && (
                <img src={url(outfit)} alt={`Thân nhân vật ${name}`} />
              )}
              {url(face) && (
                <img
                  src={url(face)}
                  alt={faceLabel ? `${name} · ${faceLabel}` : ''}
                />
              )}
            </div>
          ) : (
            <img
              className="npc-assets__art"
              src={url(view)}
              alt={`${artwork.find(([file]) => file === view)?.[1]} ${name}`}
            />
          )}
        </div>
        <div className="npc-assets__preview-foot">
          <span>
            {isSprite
              ? 'Khung sprite · 840 × 1120'
              : artwork.find(([file]) => file === view)?.[1]}
          </span>
          {isSprite && !url(outfit) && <span>Đang xem riêng lớp mặt</span>}
        </div>
      </section>
      <aside
        className="npc-assets__details"
        aria-label="Thông số và lựa chọn asset"
      >
        <h2>Chi tiết asset</h2>
        <fieldset>
          <legend>Loại ảnh</legend>
          <div className="npc-assets__choices">
            <button
              type="button"
              aria-pressed={isSprite}
              disabled={!availableOutfits.length && !availableFaces.length}
              onClick={() => setView('sprite')}
            >
              Sprite
            </button>
            {artwork.map(([file, label]) => (
              <button
                type="button"
                key={file}
                aria-pressed={view === file}
                disabled={!url(file)}
                onClick={() => setView(file)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        {isSprite && (
          <>
            <fieldset>
              <legend>Trang phục</legend>
              <div className="npc-assets__choices">
                {outfits.map(([file, label]) => (
                  <button
                    type="button"
                    key={file}
                    aria-pressed={outfit === file}
                    disabled={!url(file)}
                    onClick={() => setOutfit(file)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>
                Biểu cảm{' '}
                <span>
                  {availableFaces.length}/{expressions.length}
                </span>
              </legend>
              <div className="npc-assets__choices npc-assets__choices--faces">
                {expressions.map(([file, label]) => (
                  <button
                    type="button"
                    key={file}
                    aria-pressed={face === file}
                    disabled={!url(file)}
                    onClick={() => setFace(file)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        )}
        <div className="npc-assets__files">
          <h3>Mở ảnh gốc</h3>
          {shownAssets.map((file) => (
            <a key={file} href={url(file)} target="_blank" rel="noreferrer">
              {file} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
