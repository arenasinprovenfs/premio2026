// 3. Quadro Central da Foto (Ampliado)
    const frameX = 56;
    const frameY = 174;
    const frameW = W - 112;
    const frameH = 785;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 35;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#041f16';
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameW, frameH, 28);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameW, frameH, 28);
    ctx.clip();

    if (fotoPostImg) {
      const scaleBase = Math.max(frameW / fotoPostImg.width, frameH / fotoPostImg.height);
      const finalScale = scaleBase * zoomFoto;
      const drawW = fotoPostImg.width * finalScale;
      const drawH = fotoPostImg.height * finalScale;
      const drawX = frameX + (frameW - drawW) / 2 + offsetX;
      const drawY = frameY + (frameH - drawH) / 2 + offsetY;

      ctx.drawImage(fotoPostImg, drawX, drawY, drawW, drawH);

      const imgVignette = ctx.createLinearGradient(0, frameY + frameH - 190, 0, frameY + frameH);
      imgVignette.addColorStop(0, 'rgba(2, 19, 14, 0)');
      imgVignette.addColorStop(1, 'rgba(2, 19, 14, 0.88)');
      ctx.fillStyle = imgVignette;
      ctx.fillRect(frameX, frameY + frameH - 190, frameW, 190);
    } else {
      ctx.fillStyle = isHatTrick ? '#1f0808' : '#05291e';
      ctx.fillRect(frameX, frameY, frameW, frameH);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      ctx.setLineDash([14, 10]);
      ctx.lineWidth = 4;
      ctx.strokeRect(frameX + 36, frameY + 36, frameW - 72, frameH - 72);
      ctx.setLineDash([]);

      ctx.fillStyle = '#fde68a';
      ctx.font = '800 32px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isHatTrick ? '📸 ANEXE A FOTO DO ARTILHEIRO DO HAT-TRICK' : '📸 ANEXE A FOTO DO SÁBADO AO LADO',
        W / 2,
        frameY + frameH / 2 - 10
      );
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '500 22px system-ui, -apple-system, sans-serif';
      ctx.fillText('A foto será centralizada automaticamente nesta moldura', W / 2, frameY + frameH / 2 + 34);
    }
    ctx.restore();

    // Selo flutuante de bolas no canto superior direito da foto (exclusivo Hat-Trick)
    if (isHatTrick) {
      ctx.save();
      const pillW = 240;
      const pillH = 54;
      const pillX = frameX + frameW - pillW - 24;
      const pillY = frameY + 24;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 27);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 24px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      const numBolas = Math.min(Number(golsHatTrick) || 3, 5);
      const bolasTexto = '⚽'.repeat(numBolas);
      ctx.fillText(`${bolasTexto} ${golsHatTrick} GOLS`, pillX + pillW / 2, pillY + 36);
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameW, frameH, 28);
    ctx.stroke();
    ctx.restore();

    // 4. Faixa de Título Principal
    const bannerY = 924;
    const bannerH = 204;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;

    const bannerGrad = ctx.createLinearGradient(86, bannerY, W - 86, bannerY + bannerH);
    if (isHatTrick) {
      bannerGrad.addColorStop(0, '#7f1d1d');
      bannerGrad.addColorStop(0.5, '#1e1b18');
      bannerGrad.addColorStop(1, '#064e3b');
    } else {
      bannerGrad.addColorStop(0, '#064e3b');
      bannerGrad.addColorStop(0.5, '#022c22');
      bannerGrad.addColorStop(1, '#7f1d1d');
    }
    ctx.fillStyle = bannerGrad;
    ctx.beginPath();
    ctx.roundRect(86, bannerY, W - 172, bannerH, 22);
    ctx.fill();

    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();
    ctx.restore();

    // Tag superior do banner
    ctx.save();
    const tagW = isHatTrick ? 340 : 280;
    const tagH = 34;
    const tagX = W / 2 - tagW / 2;
    const tagY = bannerY - 17;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.roundRect(tagX, tagY, tagW, tagH, 17);
    ctx.fill();

    ctx.fillStyle = '#02130e';
    ctx.font = '900 18px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      isHatTrick ? `⚽ ARTILHEIRO DA PARTIDA • ${golsHatTrick} GOLS` : '👑 DESTAQUES DA ARENA',
      W / 2,
      tagY + 23
    );
    ctx.restore();

    // Texto Central do Banner
    ctx.save();
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 10;

    if (isHatTrick) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 42px system-ui, -apple-system, sans-serif';
      ctx.fillText((tituloPost || 'HAT-TRICK').toUpperCase(), W / 2, bannerY + 60);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 66px system-ui, -apple-system, sans-serif';
      ctx.fillText((jogadorHatTrick || 'ATLETA').toUpperCase(), W / 2, bannerY + 124);

      ctx.fillStyle = '#fde68a';
      ctx.font = '700 25px system-ui, -apple-system, sans-serif';
      ctx.fillText(`“${subtituloPost || FRASES_HATTRICK[0]}”`, W / 2, bannerY + 172);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 72px system-ui, -apple-system, sans-serif';
      ctx.fillText((tituloPost || 'REIS DO SÁBADO').toUpperCase(), W / 2, bannerY + 94);

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(220, bannerY + 118);
      ctx.lineTo(W - 220, bannerY + 118);
      ctx.stroke();

      ctx.fillStyle = '#fde68a';
      ctx.font = '700 28px system-ui, -apple-system, sans-serif';
      ctx.fillText(`“${subtituloPost || FRASES_REIS[0]}”`, W / 2, bannerY + 164);
    }
    ctx.restore();

    // 5. Faixa Compacta dos Patrocinadores
    const sponsorAreaY = 1152;
    const sponsorAreaH = 156;

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.beginPath();
    ctx.roundRect(56, sponsorAreaY, W - 112, sponsorAreaH, 18);
    ctx.fill();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#064e3b';
    ctx.font = '900 15px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PATROCINADORES OFICIAIS • ARENA SINPROVENFS', W / 2, sponsorAreaY + 24);

    if (patrocinadoresCarregadosImgs.length > 0) {
      const count = patrocinadoresCarregadosImgs.length;
      const innerW = W - 160;
      const slotW = innerW / count;
      const maxLogoH = 92;
      const maxLogoW = slotW - 24;

      patrocinadoresCarregadosImgs.forEach((img, index) => {
        const ratio = Math.min(maxLogoW / img.width, maxLogoH / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        const x = 80 + slotW * index + (slotW - w) / 2;
        const y = sponsorAreaY + 40 + (maxLogoH - h) / 2;
        ctx.drawImage(img, x, y, w, h);
      });
    } else {
      const slots = 5;
      const innerW = W - 160;
      const slotW = innerW / slots;
      for (let i = 0; i < slots; i++) {
        const sx = 80 + slotW * i + 10;
        const sw = slotW - 20;
        const sy = sponsorAreaY + 40;
        const sh = 94;

        ctx.strokeStyle = '#cbd5e1';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        ctx.strokeRect(sx, sy, sw, sh);
        ctx.setLineDash([]);

        ctx.fillStyle = '#64748b';
        ctx.font = '700 13px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`LOGO ${i + 1}`, sx + sw / 2, sy + sh / 2 + 5);
      }
    }
    ctx.restore();