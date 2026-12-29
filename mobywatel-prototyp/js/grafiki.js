const renderLogoHtml = () => {
  const name = ASSET_FILES.logo;
  const url = resolveAssetUrl(name);
  const eagleSvg = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" data-fallback style="${url ? 'display:none;' : 'display:flex;'}">
      <path d="M12 3l1.2 1.8 1.8-.6-.4 2.1L16.8 8l-2 1.3c1.6.9 2.9 2.2 3.2 4-.8-.3-1.6-.4-2.4-.2.5 1.3.2 2.8-.8 3.9-.7-.5-1.4-.7-2.2-.7-.3 1.2-.6 2.1-.6 2.7-.1-.6-.4-1.5-.6-2.7-.8 0-1.5.2-2.2.7-1-1.1-1.3-2.6-.8-3.9-.8-.2-1.6-.1-2.4.2.3-1.8 1.6-3.1 3.2-4l-2-1.3 2.2-1.7L9 4.2l1.8.6L12 3z" fill="#FFFFFF"/>
    </svg>`;
  const img = url
    ? `<img src="${url}" alt="mObywatel" onerror="onAssetFail(this)" />`
    : '';
  return `<div class="logo-box">${img}${eagleSvg}</div>`;
}

const renderCardFallback = (doc, isStrip) => {
  const patternLines = doc.id === 'mdowod'
    ? `<svg class="fb-pattern" viewBox="0 0 320 200" preserveAspectRatio="none"><circle cx="260" cy="110" r="90" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="260" cy="110" r="68" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="260" cy="110" r="46" fill="none" stroke="#fff" stroke-width="1.2"/></svg>`
    : doc.id === 'kdr' || doc.id === 'legitymacja'
      ? `<svg class="fb-pattern" viewBox="0 0 320 200" preserveAspectRatio="none"><circle cx="310" cy="10" r="100" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="310" cy="10" r="124" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="310" cy="10" r="148" fill="none" stroke="#fff" stroke-width="1.2"/></svg>`
      : `<svg class="fb-pattern" viewBox="0 0 320 200" preserveAspectRatio="none"><path d="M-20 200 L140 -20 M20 200 L180 -20 M60 200 L22<PASSWORD> -<PASSWORD> M14<PASSWORD> 2<PASSWORD> L3<PASSWORD> -<PASSWORD> M18<PASSWORD> 2<PASSWORD> L34<PASSWORD> -<PASSWORD> M22<PASSWORD> 2<PASSWORD> L38<PASSWORD> -<PASSWORD>" stroke="#fff" stroke-width="1.2"/></svg>`;

  const emblem = doc.id === 'prawoJazdy'
    ? `<span style="font-size:11px;font-weight:800;letter-spacing:0.04em;">PL</span>`
    : doc.id === 'legitymacja'
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-6.8 9.2L12 16l6.8-3.8V16c0 2-3.1 3.8-6.8 3.8S5.2 18 5.2 16v-3.8z"/></svg>`
      : doc.id === 'kdr'
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><circle cx="9" cy="8" r="2.5"/><circle cx="15.5" cy="9" r="2"/><path d="M5 18c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5H5zm9 0c0-1.9 1.2-3.5 2.8-3.5 1.6 0 2.7 1.6 2.7 3.5H14z"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 3l1.3 2 2-.6-.4 2.1L17 8.2l-2 1.2c1.6.9 2.7 2.2 3 3.9-.8-.3-1.5-.4-2.3-.2.4 1.2.1 2.6-.8 3.6-.7-.4-1.4-.6-2.1-.6-.3 1.1-.6 2-.8 2.6-.2-.6-.5-1.5-.8-2.6-.7 0-1.4.2-2.1.6-.9-1-1.2-2.4-.8-3.6-.8-.2-1.5-.1-2.3.2.3-1.7 1.4-3 3-3.9L7 8.2l2.1-1.7-.4-2.1 2 .6L12 3z"/></svg>`;

  return `
    <div class="fallback-card ${doc.fbClass} ${isStrip ? 'is-strip' : ''}" data-fallback style="display:flex;">
      ${patternLines}
      <div class="fb-title">${doc.title}</div>
      <div class="fb-badge" style="${isStrip ? 'margin-left:auto;' : ''}">${emblem}</div>
    </div>`;
}

const renderDocGraphic = function(doc, styleOverride, standalone = false) {
  const style = styleOverride || state.docStyle;
  const isStrip = style === 'strip';
  const filename = ASSET_FILES[style][doc.id];
  const url = resolveAssetUrl(filename);
  const fbHtml = renderCardFallback(doc, isStrip).replace('display:flex;', url ? 'display:none;' : 'display:flex;');
  const imgHtml = url
    ? `<img src="${url}" alt="${doc.title}" onerror="onAssetFail(this)" />`
    : '';

  return `<div class="doc-media-frame ${standalone ? 'standalone' : ''}">${imgHtml}${fbHtml}</div>`;
}
