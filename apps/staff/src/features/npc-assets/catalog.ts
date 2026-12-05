export const npcCatalog = [
  ['0', 'Hân', 'Chàng Khờ'],
  ['I', 'Nhật', 'Nhà Ảo Thuật'],
  ['II', 'Phương', 'Nữ Tư Tế'],
  ['III', 'Mai', 'Hoàng Hậu'],
  ['IV', 'Hồng', 'Hoàng Đế'],
  ['V', 'Minh', 'Giáo Hoàng'],
  ['VI', 'Lộc', 'Tình Nhân'],
  ['VII', 'Mạnh', 'Cỗ Xe'],
  ['VIII', 'Nam', 'Sức Mạnh'],
  ['IX', 'Hiếu', 'Ẩn Sĩ'],
  ['X', 'Tiên', 'Bánh Xe Số Phận'],
  ['XI', 'Đạt', 'Công Lý'],
  ['XII', 'Luân', 'Người Treo Ngược'],
  ['XIII', 'Tấn', 'Cái Chết'],
  ['XIV', 'Lam', 'Tiết Độ'],
  ['XV', 'Phát', 'Ác Quỷ'],
  ['XVI', 'Hải', 'Toà Tháp'],
  ['XVII', 'My', 'Ngôi Sao'],
  ['XVIII', 'Sang', 'Mặt Trăng'],
  ['XIX', 'Bảo', 'Mặt Trời'],
  ['XX', 'Thảo', 'Phán Xét'],
  ['XXI', 'Ngọc', 'Thế Giới'],
] as const;

export const expressions = [
  ['face/binh_thuong.png', 'Bình thường'],
  ['face/vui.png', 'Vui'],
  ['face/cuoi_lon.png', 'Cười lớn'],
  ['face/ngac_nhien.png', 'Ngạc nhiên'],
  ['face/suy_nghi.png', 'Suy nghĩ'],
  ['face/lo_lang.png', 'Lo lắng'],
  ['face/kho_chiu.png', 'Khó chịu'],
  ['face/buon.png', 'Buồn'],
] as const;

export const outfits = [
  ['body_company.png', 'Văn phòng'],
  ['body_off.png', 'Ngoài giờ'],
] as const;

export const artwork = [
  ['portrait.png', 'Chân dung'],
  ['card.png', 'Thẻ Tarot'],
  ['avatar.png', 'Avatar'],
  ['ref_sheet.png', 'Ảnh tham chiếu'],
] as const;

export const assetNames = [...outfits, ...artwork, ...expressions].map(
  ([file]) => file,
);
export type AssetIndex = Record<string, string>;
