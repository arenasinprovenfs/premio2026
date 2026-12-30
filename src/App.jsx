import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { db } from './firebase';
import { collection, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';

const NOME_DESENVOLVEDOR = "Prof. Me. Ícaro Galvão";

export const ASSOCIADOS_OPCOES = [
  "Adriano", "Albino", "Amaury", "André", "Babinha", "Ballet", "Beradeiro", "Canário", 
  "Capela", "Carioca", "Convidado", "Dai", "Diniz", "Dyeggo", "Filipinho", "Gamarra", "Garcia", 
  "Guga", "Gusta", "Gutto", "Harley", "I. Galvão", "Jandir", "Jefinho", "Juracy", 
  "Kiko", "Lucas", "M. Galvão", "M. Yuri", "Marcola", "Marcelinho", "Michel", "Minuano", 
  "Miskinis", "Morais", "Murilo", "Nando", "Oliveira", "Otaner", "PH", "PJ", 
  "R. Mateus", "Rafa", "Rafael Santana", "Rapha Diniz", "Raul", "Reinaldo", 
  "Ricardo", "Robério", "Rodrigo", "Talisca", "Vanderson", "Vini HC", "Vitinho", "Xinha", "Zé Paulo"
];

export const GOLEIROS_OPCOES = ["Tellê", "Baianinho", "Roberto", "Rogério", "Adriel", "Gol. Convidado"];

const dadosMangabeiraBase = [
  { nome: "Adriano", pontos: 65 }, { nome: "Rodrigo", pontos: 56 }, { nome: "Jandir", pontos: 56 },
  { nome: "Ballet", pontos: 55 }, { nome: "Robério", pontos: 54 }, { nome: "Lucas", pontos: 51 },
  { nome: "Talisca", pontos: 51 }, { nome: "Rafa", pontos: 50 }, { nome: "Ricardo", pontos: 47 },
  { nome: "Raul", pontos: 47 }, { nome: "Canário", pontos: 46 }, { nome: "Reinaldo", pontos: 46 },
  { nome: "Minuano", pontos: 45 }, { nome: "Rafael Santana", pontos: 44 },
  { nome: "PJ", pontos: 44 }, { nome: "Albino", pontos: 44 }, { nome: "Amaury", pontos: 43 },
  { nome: "Capela", pontos: 42 }, { nome: "Vini HC", pontos: 41 }, { nome: "M. Yuri", pontos: 40 },
  { nome: "Oliveira", pontos: 40 }, { nome: "Rapha Diniz", pontos: 40 }, { nome: "I. Galvão", pontos: 38 },
  { nome: "Gamarra", pontos: 37 }, { nome: "Morais", pontos: 37 }, { nome: "Vanderson", pontos: 36 },
  { nome: "R. Mateus", pontos: 34 }, { nome: "André", pontos: 34 }, { nome: "Michel", pontos: 31 },
  { nome: "Garcia", pontos: 31 }, { nome: "Marcelinho", pontos: 30 }, { nome: "Harley", pontos: 30 },
  { nome: "M. Galvão", pontos: 28 }, { nome: "Filipinho", pontos: 28 }, { nome: "Nando", pontos: 27 },
  { nome: "Otaner", pontos: 26 }, { nome: "Gusta", pontos: 26 }, { nome: "Murilo", pontos: 25 },
  { nome: "Gutto", pontos: 25 }, { nome: "Diniz", pontos: 23 }, { nome: "Dyeggo", pontos: 20 },
  { nome: "Carioca", pontos: 18 }, { nome: "Zé Paulo", pontos: 16 }, { nome: "Juracy", pontos: 13 },
  { nome: "Kiko", pontos: 13 }, { nome: "PH", pontos: 11 }, { nome: "Babinha", pontos: 8 },
  { nome: "Marcola", pontos: 8 }, { nome: "Guga", pontos: 7 }, { nome: "Miskinis", pontos: 6 },
  { nome: "Dai", pontos: 4 }, { nome: "Gilberto", pontos: 3 }, { nome: "Jefinho", pontos: 3 },
  { nome: "Vitinho", pontos: 0 }, { nome: "Xinha", pontos: 0 }
];

const dadosBrocadorBase = [
  { nome: "Rodrigo", gols: 45 }, { nome: "Raul", gols: 44 },
  { nome: "Rafa", gols: 36 }, { nome: "Lucas", gols: 29 }, { nome: "Ricardo", gols: 29 },
  { nome: "Jandir", gols: 25 }, { nome: "M. Yuri", gols: 23 }, { nome: "Gutto", gols: 22 },
  { nome: "Murilo", gols: 19 }, { nome: "Nando", gols: 18 }, { nome: "Adriano", gols: 15 },
  { nome: "Diniz", gols: 12 }, { nome: "André", gols: 12 }, { nome: "PH", gols: 11 },
  { nome: "Canário", gols: 11 }, { nome: "Vini HC", gols: 11 }, { nome: "Gamarra", gols: 10 },
  { nome: "Vanderson", gols: 10 }, { nome: "R. Mateus", gols: 10 }, { nome: "Gusta", gols: 9 },
  { nome: "Morais", gols: 8 }, { nome: "Robério", gols: 7 }, { nome: "Talisca", gols: 7 },
  { nome: "Filipinho", gols: 7 }, { nome: "Ballet", gols: 6 }, { nome: "Carioca", gols: 6 },
  { nome: "Michel", gols: 5 }, { nome: "Minuano", gols: 5 }, { nome: "PJ", gols: 4 },
  { nome: "Otaner", gols: 4 }, { nome: "Reinaldo", gols: 4 }, { nome: "Jefinho", gols: 3 },
  { nome: "Juracy", gols: 3 }, { nome: "Marcelinho", gols: 3 }, { nome: "Capela", gols: 3 },
  { nome: "Guga", gols: 3 }, { nome: "Dai", gols: 2 }, { nome: "Telle", gols: 2 },
  { nome: "Rapha Diniz", gols: 2 }, { nome: "Albino", gols: 2 }, { nome: "Zé Paulo", gols: 2 },
  { nome: "Dyeggo", gols: 1 }, { nome: "Babinha", gols: 1 }, { nome: "Garcia", gols: 1 },
  { nome: "M. Galvão", gols: 1 }, { nome: "Amaury", gols: 1 }, { nome: "Ivamário", gols: 1 },
  { nome: "Rafha Santana", gols: 1 }, { nome: "Oliveira", gols: 1 }, { nome: "Marcola", gols: 1 },
  { nome: "Beradeiro", gols: 1 }, { nome: "Vitinho", gols: 0 }, { nome: "Xinha", gols: 0 },
  { nome: "Tellê", gols: 0 }, { nome: "Baianinho", gols: 0 }, { nome: "Roberto", gols: 0 },
  { nome: "Rogério", gols: 0 }, { nome: "Adriel", gols: 0 }
];

const dadosCesarBase = [
  { nome: 'Tellê', pontos: 79, golsSofridos: 106 },
  { nome: 'Baianinho', pontos: 54, golsSofridos: 177 },
  { nome: 'Roberto', pontos: 46, golsSofridos: 118 },
  { nome: 'Rogério', pontos: 16, golsSofridos: 52 },
  { nome: 'Adriel', pontos: 1, golsSofridos: 2 }
];

const historicoCampeoesBase = [
  {
    ano: 2025,
    mangabeira: "Rodrigo (107 pts)",
    brocador: "Rodrigo (57 Gols)",
    cesar: "Tellê (109 pts)",
    timeCampeaoNome: "Cabo Verde",
    timeCampeaoElenco: "Tellê, Albino, Dyeggo, Oliveira, Gusta, PJ, Raul, Nando, Rodrigo",
    selecao: "Tellê, Marcelinho, Ballet, Robério, Michel, Oliveira, Rodrigo, Ricardo"
  },
  {
    ano: 2024,
    mangabeira: "Talisca (90 pts)",
    brocador: "Michel Yuri (66 Gols)",
    cesar: "Baianinho (95 pts)",
    timeCampeaoNome: "Clonazepan",
    timeCampeaoElenco: "Baianinho, Ballet, Albino, Leandro Lyra, Dyeggo, Tairon, Xinha, Amaury, Minuano, Nando, Michel Yuri, Galindo",
    selecao: "Baianinho, Ícaro Galvão, Talisca, Marcelinho, Minuano, Michel Yuri, Vanderson, Ballet"
  },
  {
    ano: 2023,
    mangabeira: "Jandir (98 pts)",
    brocador: "Raul (47 Gols)",
    cesar: "Baianinho (86 pts)",
    timeCampeaoNome: "Al Shabab",
    timeCampeaoElenco: "Tellê, Albino, Reinaldo, Lucivan, Zé Paulo, Gamarra, Rodrigo, João Alexandre, Beradeiro, Ian, Vinicius",
    selecao: "Baianinho, Ícaro Galvão, Jura, Marcelinho, Oliveira, Michel, Jandir, Gamarra"
  },
  {
    ano: 2022,
    mangabeira: "Ícaro Galvão (91 pts)",
    brocador: "Michel Yuri (76 Gols)",
    cesar: "Não Houve",
    timeCampeaoNome: "Brasil Azivis",
    timeCampeaoElenco: "Baianinho, Babinha, Ícaro Galvão, Yure, Paraguai, Marcelo Barata, Michel Yuri, Ricardo, PJ, Michel, Atanael",
    selecao: "Baianinho, Ícaro Galvão, Robério, Kiko, Michel, Michel Yuri, Rodrigo, Gamarra"
  },
  {
    ano: 2021,
    mangabeira: "Não Houve",
    brocador: "Não Houve",
    cesar: "Não Houve",
    timeCampeaoNome: "Caracu",
    timeCampeaoElenco: "Matheus Silva, Ícaro Galvão, Mangabeira, Oliveira, Ivamário, PJ, Morais, Filipinho, Nando, Clóvis Júnior",
    selecao: "Não Houve"
  }
];

const FRASES_REIS = [
  "Donos do campo, senhores da resenha!",
  "Respeita quem mandou no baba hoje!",
  "Futebol arte, raça e resenha garantida!",
  "Mais um sábado histórico na Arena!"
];

const FRASES_HATTRICK = [
  "Pediu música no Fantástico! Noite mágica!",
  "Artilheiro implacável dentro das quatro linhas!",
  "Chuva de gols na Arena Sinprovenfs!",
  "Faro de gol apurado e bola no barbante!"
];

const otimizarLogoParaBanco = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 360;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png', 0.9));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
};

export default function App() {
  const [aba, setAba] = useState('geral');
  const [subAbaAdmin, setSubAbaAdmin] = useState('sumula');
  const [historico, setHistorico] = useState([]);
  const [dataSelecionada, setDataSelecionada] = useState('');
  const [temporadaJogos, setTemporadaJogos] = useState('2027');

  const [historicoCampeoesBanco, setHistoricoCampeoesBanco] = useState([]);
  const [histAno, setHistAno] = useState('2026');
  const [histMangabeira, setHistMangabeira] = useState('');
  const [histBrocador, setHistBrocador] = useState('');
  const [histCesar, setHistCesar] = useState('');
  const [histTimeNome, setHistTimeNome] = useState('');
  const [histTimeElenco, setHistTimeElenco] = useState('');
  const [histSelecao, setHistSelecao] = useState('');
  const [salvandoHist, setSalvandoHist] = useState(false);

  const fogosCanvasRef = useRef(null);
  const fogosAnimRef = useRef(null);

  const dispararFogosEChuvaPrata = () => {
    const canvas = fogosCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    if (fogosAnimRef.current) cancelAnimationFrame(fogosAnimRef.current);

    const coresPrata = ['#ffffff', '#e2e8f0', '#cbd5e1', '#94a3b8', '#f8fafc', '#fde68a', '#fbbf24'];
    const particulas = [];

    for (let i = 0; i < 160; i++) {
      particulas.push({
        tipo: 'prata',
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height * 0.7,
        vx: (Math.random() - 0.5) * 2.5,
        vy: 2.5 + Math.random() * 4,
        w: 4 + Math.random() * 6,
        h: 8 + Math.random() * 12,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        cor: coresPrata[Math.floor(Math.random() * coresPrata.length)],
        alpha: 1,
        decay: 0.002 + Math.random() * 0.002
      });
    }

    const pontosFogos = [
      { x: canvas.width * 0.2, y: canvas.height * 0.28 },
      { x: canvas.width * 0.5, y: canvas.height * 0.2 },
      { x: canvas.width * 0.8, y: canvas.height * 0.28 },
      { x: canvas.width * 0.35, y: canvas.height * 0.42 },
      { x: canvas.width * 0.65, y: canvas.height * 0.42 }
    ];

    pontosFogos.forEach((ponto, idx) => {
      const corBase = ['#fbbf24', '#34d399', '#f8fafc', '#f472b6', '#38bdf8'][idx % 5];
      for (let j = 0; j < 45; j++) {
        const angulo = (Math.PI * 2 * j) / 45 + (Math.random() - 0.5) * 0.1;
        const vel = 2 + Math.random() * 6;
        particulas.push({
          tipo: 'fogo',
          x: ponto.x,
          y: ponto.y,
          vx: Math.cos(angulo) * vel,
          vy: Math.sin(angulo) * vel,
          raio: 2 + Math.random() * 2.5,
          cor: Math.random() > 0.35 ? corBase : '#ffffff',
          alpha: 1,
          decay: 0.012 + Math.random() * 0.01
        });
      }
    });

    const animar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let vivas = 0;
      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];
        if (p.alpha <= 0) continue;
        vivas++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        if (p.tipo === 'prata') {
          p.x += p.vx + Math.sin(p.rot) * 0.5;
          p.y += p.vy;
          p.rot += p.vRot;
          p.alpha -= p.decay;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.cor;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.07;
          p.vx *= 0.98;
          p.alpha -= p.decay;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
          ctx.fillStyle = p.cor;
          ctx.shadowColor = p.cor;
          ctx.shadowBlur = 8;
          ctx.fill();
        }
        ctx.restore();
      }
      if (vivas > 0) fogosAnimRef.current = requestAnimationFrame(animar);
      else { ctx.clearRect(0, 0, canvas.width, canvas.height); fogosAnimRef.current = null; }
    };
    animar();
  };

  const [patrocinadoresBanco, setPatrocinadoresBanco] = useState([]);
  const [patrocinadoresSelecionadosIds, setPatrocinadoresSelecionadosIds] = useState([]);
  const [patrocinadoresCarregadosImgs, setPatrocinadoresCarregadosImgs] = useState([]);
  const [novoPatrocinadorNome, setNovoPatrocinadorNome] = useState('');
  const [novoPatrocinadorFile, setNovoPatrocinadorFile] = useState(null);
  const [salvandoPatrocinador, setSalvandoPatrocinador] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "partidas"), (snapshot) => {
      const docsData = snapshot.docs.map(doc => doc.data());
      if (docsData.length > 0) {
        const rodadasMap = {};
        docsData.forEach(jogo => {
          if (!rodadasMap[jogo.dataRodada]) rodadasMap[jogo.dataRodada] = [];
          rodadasMap[jogo.dataRodada].push(jogo);
        });
        const historicoFormatado = Object.keys(rodadasMap)
          .map(data => ({ data, jogos: rodadasMap[data] }))
          .sort((a, b) => {
            const [diaA, mesA, anoA] = a.data.split('/').map(Number);
            const [diaB, mesB, anoB] = b.data.split('/').map(Number);
            return new Date(anoB, mesB - 1, diaB) - new Date(anoA, mesA - 1, diaA);
          });
        setHistorico(historicoFormatado);
      } else {
        setHistorico([]);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "historico"), (snapshot) => {
      setHistoricoCampeoesBanco(snapshot.docs.map(d => d.data()));
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "patrocinadores"), (snapshot) => {
      const lista = snapshot.docs.map(d => d.data()).sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
      setPatrocinadoresBanco(lista);
      setPatrocinadoresSelecionadosIds((prev) => {
        if (prev.length === 0 && lista.length > 0) return lista.filter(p => p.ativoPadrao !== false).slice(0, 6).map(p => p.id);
        return prev.filter(id => lista.some(p => p.id === id));
      });
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const selecionados = patrocinadoresBanco.filter(p => patrocinadoresSelecionadosIds.includes(p.id));
    if (selecionados.length === 0) { setPatrocinadoresCarregadosImgs([]); return; }
    Promise.all(
      selecionados.map((p) => new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = p.logoBase64;
      }))
    ).then((imgs) => setPatrocinadoresCarregadosImgs(imgs.filter(Boolean)));
  }, [patrocinadoresBanco, patrocinadoresSelecionadosIds]);

  useEffect(() => {
    const daTemp = historico.filter(r => r.data.endsWith(`/${temporadaJogos}`));
    if (daTemp.length > 0 && !daTemp.some(r => r.data === dataSelecionada)) {
      setDataSelecionada(daTemp[0].data);
    }
  }, [historico, dataSelecionada, temporadaJogos]);

  const [senhaInput, setSenhaInput] = useState('');
  const [autenticado, setAutenticado] = useState(false);

  const [jogoEditandoId, setJogoEditandoId] = useState(null);
  const [dataJogo, setDataJogo] = useState('2027-01-02');
  const [goleiroA, setGoleiroA] = useState(GOLEIROS_OPCOES[0]);
  const [goleiroB, setGoleiroB] = useState(GOLEIROS_OPCOES[1]);
  const [jogadoresA, setJogadoresA] = useState([]);
  const [jogadoresB, setJogadoresB] = useState([]);
  const [substitutosA, setSubstitutosA] = useState([]);
  const [substitutosB, setSubstitutosB] = useState([]);
  const [golsA, setGolsA] = useState(0);
  const [golsB, setGolsB] = useState(0);
  const [golsDetalhados, setGolsDetalhados] = useState({});

  const canvasRef = useRef(null);
  const [tipoArte, setTipoArte] = useState('reis');
  const [fotoPostImg, setFotoPostImg] = useState(null);
  const [logoArenaImg, setLogoArenaImg] = useState(null);
  const [tituloPost, setTituloPost] = useState('REIS DO SÁBADO');
  const [subtituloPost, setSubtituloPost] = useState('Donos do campo, senhores da resenha!');
  const [dataPostTexto, setDataPostTexto] = useState('ANO - 2027');
  const [jogadorHatTrick, setJogadorHatTrick] = useState('Rodrigo');
  const [golsHatTrick, setGolsHatTrick] = useState(3);
  const [zoomFoto, setZoomFoto] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [gerandoImagem, setGerandoImagem] = useState(false);

  useEffect(() => {
    const imgLogo = new Image();
    imgLogo.src = '/logo.png';
    imgLogo.onload = () => setLogoArenaImg(imgLogo);
  }, []);

  useEffect(() => {
    const listaTimeA = Array.from(new Set([goleiroA, ...jogadoresA, ...(substitutosA || []), `⚠️ Gol Contra (Time Vermelho)`]));
    const listaTimeB = Array.from(new Set([goleiroB, ...jogadoresB, ...(substitutosB || []), `⚠️ Gol Contra (Time Branco)`]));
    let totalA = 0, totalB = 0;
    listaTimeA.forEach(nome => { if (golsDetalhados[nome]) totalA += golsDetalhados[nome]; });
    listaTimeB.forEach(nome => { if (golsDetalhados[nome]) totalB += golsDetalhados[nome]; });
    setGolsA(totalA);
    setGolsB(totalB);
  }, [golsDetalhados, goleiroA, goleiroB, jogadoresA, jogadoresB, substitutosA, substitutosB]);

  const resetForm = () => {
    setJogoEditandoId(null);
    setGoleiroA(GOLEIROS_OPCOES[0]);
    setGoleiroB(GOLEIROS_OPCOES[1]);
    setJogadoresA([]);
    setJogadoresB([]);
    setSubstitutosA([]);
    setSubstitutosB([]);
    setGolsA(0);
    setGolsB(0);
    setGolsDetalhados({});
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (senhaInput === 'sinprovenfs2026') setAutenticado(true);
    else alert('Senha incorreta!');
  };

  const toggleJogador = (time, nome) => {
    if (time === 'A') {
      setJogadoresA(prev => prev.includes(nome) ? prev.filter(x => x !== nome) : [...prev, nome]);
      setSubstitutosA(prev => prev.filter(x => x !== nome));
    } else {
      setJogadoresB(prev => prev.includes(nome) ? prev.filter(x => x !== nome) : [...prev, nome]);
      setSubstitutosB(prev => prev.filter(x => x !== nome));
    }
  };

  const toggleSubstituto = (time, nome) => {
    if (time === 'A') {
      setSubstitutosA(prev => prev.includes(nome) ? prev.filter(x => x !== nome) : [...prev, nome]);
      setJogadoresA(prev => prev.filter(x => x !== nome));
    } else {
      setSubstitutosB(prev => prev.includes(nome) ? prev.filter(x => x !== nome) : [...prev, nome]);
      setJogadoresB(prev => prev.filter(x => x !== nome));
    }
  };

  const handleGolsJogador = (nome, delta) => {
    setGolsDetalhados(prev => ({ ...prev, [nome]: Math.max(0, (prev[nome] || 0) + delta) }));
  };

  const handleEditarJogo = (dataRodada, jogo) => {
    if (!autenticado) { setSubAbaAdmin('sumula'); setAba('cadastrar'); alert('Faça login como administrador para editar partidas.'); return; }
    const partes = dataRodada.split('/');
    if (partes.length === 3) setDataJogo(`${partes[2]}-${partes[1]}-${partes[0]}`);
    setJogoEditandoId(jogo.id);
    setGoleiroA(jogo.goleiroA === "Convidado" ? "Gol. Convidado" : jogo.goleiroA);
    setGoleiroB(jogo.goleiroB === "Convidado" ? "Gol. Convidado" : jogo.goleiroB);
    setJogadoresA(jogo.jogadoresA || []);
    setJogadoresB(jogo.jogadoresB || []);
    setSubstitutosA(jogo.substitutosA || []);
    setSubstitutosB(jogo.substitutosB || []);
    setGolsA(jogo.golsA);
    setGolsB(jogo.golsB);
    const mapGols = {};
    if (jogo.golsMarcados) jogo.golsMarcados.forEach(g => { mapGols[g.jogador] = g.quantidade; });
    setGolsDetalhados(mapGols);
    setSubAbaAdmin('sumula');
    setAba('cadastrar');
  };

  const handleDeletarJogo = async (idJogo) => {
    if (!autenticado) { setSubAbaAdmin('sumula'); setAba('cadastrar'); alert('Faça login como administrador para excluir partidas.'); return; }
    if (window.confirm('Tem certeza de que deseja excluir esta súmula?')) {
      try { await deleteDoc(doc(db, "partidas", idJogo)); alert('Súmula excluída com sucesso!'); }
      catch (err) { console.error(err); alert('Erro ao excluir a súmula.'); }
    }
  };

  const handleSalvarJogo = async (e) => {
    e.preventDefault();
    const dataFormatada = dataJogo.split('-').reverse().join('/');
    const golsMarcadosArray = Object.entries(golsDetalhados).filter(([_, q]) => q > 0).map(([jogador, quantidade]) => ({ jogador, quantidade }));
    const idJogo = jogoEditandoId || `j_${Date.now()}`;
    const rodadaExistente = historico.find(r => r.data === dataFormatada);
    const numPartida = rodadaExistente ? rodadaExistente.jogos.length + 1 : 1;

    try {
      await setDoc(doc(db, "partidas", idJogo), {
        id: idJogo, dataRodada: dataFormatada, partida: `PARTIDA ${String(numPartida).padStart(2, '0')}`,
        timeA: `Time Vermelho`, timeB: `Time Branco`, golsA: Number(golsA), golsB: Number(golsB),
        goleiroA: goleiroA === "Convidado" ? "Gol. Convidado" : goleiroA,
        goleiroB: goleiroB === "Convidado" ? "Gol. Convidado" : goleiroB,
        jogadoresA, jogadoresB, substitutosA, substitutosB, golsMarcados: golsMarcadosArray
      });
      alert(jogoEditandoId ? 'Súmula atualizada!' : 'Nova partida salva!');
      const anoSalvo = dataFormatada.split('/')[2];
      if (anoSalvo === '2026' || anoSalvo === '2027') setTemporadaJogos(anoSalvo);
      setDataSelecionada(dataFormatada);
      resetForm();
      setAba('jogos');
    } catch (err) { console.error(err); alert('Erro ao salvar no Firestore!'); }
  };

  const calcularRankings = () => {
    let mangabeira = temporadaJogos === '2026' ? JSON.parse(JSON.stringify(dadosMangabeiraBase)) : ASSOCIADOS_OPCOES.filter(n => n !== "Convidado").map(nome => ({ nome, pontos: 0 }));
    let brocador = temporadaJogos === '2026' ? JSON.parse(JSON.stringify(dadosBrocadorBase)) : [...ASSOCIADOS_OPCOES.filter(n => n !== "Convidado"), ...GOLEIROS_OPCOES.filter(n => n !== "Gol. Convidado")].map(nome => ({ nome, gols: 0 }));
    let cesar = temporadaJogos === '2026' ? JSON.parse(JSON.stringify(dadosCesarBase)) : GOLEIROS_OPCOES.filter(n => n !== "Gol. Convidado").map(nome => ({ nome, pontos: 0, golsSofridos: 0 }));

    historico.filter(r => r.data.endsWith(`/${temporadaJogos}`)).forEach(r => {
      r.jogos.forEach(j => {
        const ptsA = j.golsA > j.golsB ? 3 : (j.golsA === j.golsB ? 1 : 0);
        const ptsB = j.golsB > j.golsA ? 3 : (j.golsA === j.golsB ? 1 : 0);
        j.jogadoresA.forEach(nome => { if (nome !== "Convidado") { let p = mangabeira.find(x => x.nome === nome); if (p) p.pontos += ptsA; else mangabeira.push({ nome, pontos: ptsA }); } });
        j.jogadoresB.forEach(nome => { if (nome !== "Convidado") { let p = mangabeira.find(x => x.nome === nome); if (p) p.pontos += ptsB; else mangabeira.push({ nome, pontos: ptsB }); } });
        j.golsMarcados.forEach(g => { if (g.jogador !== "Convidado" && g.jogador !== "Gol. Convidado" && !g.jogador.includes("Gol Contra")) { let p = brocador.find(x => x.nome === g.jogador); if (p) p.gols += g.quantidade; else brocador.push({ nome: g.jogador, gols: g.quantidade }); } });
        if (j.goleiroA !== "Convidado" && j.goleiroA !== "Gol. Convidado") { let golA = cesar.find(x => x.nome === j.goleiroA); if (golA) { golA.golsSofridos += j.golsB; golA.pontos += ptsA; } }
        if (j.goleiroB !== "Convidado" && j.goleiroB !== "Gol. Convidado") { let golB = cesar.find(x => x.nome === j.goleiroB); if (golB) { golB.golsSofridos += j.golsA; golB.pontos += ptsB; } }
      });
    });

    return {
      mangabeira: mangabeira.sort((a, b) => b.pontos - a.pontos).map((item, i) => ({ ...item, pos: i + 1 })),
      brocador: brocador.sort((a, b) => b.gols - a.gols).map((item, i) => ({ ...item, pos: i + 1 })),
      cesar: cesar.sort((a, b) => b.pontos - a.pontos).map((item, i) => ({ ...item, pos: i + 1 }))
    };
  };

  const { mangabeira: rankingMangabeira, brocador: rankingBrocador, cesar: rankingCesar } = calcularRankings();

  const historicoMapa = {};
  historicoCampeoesBase.forEach(item => { historicoMapa[String(item.ano)] = item; });
  historicoCampeoesBanco.forEach(item => { historicoMapa[String(item.ano)] = item; });
  const historicoCampeoes = Object.values(historicoMapa).sort((a, b) => Number(b.ano) - Number(a.ano));

  const historicoDaTemporada = historico.filter(r => r.data.endsWith(`/${temporadaJogos}`));
  const rodadaAtual = historicoDaTemporada.find(r => r.data === dataSelecionada) || historicoDaTemporada[0];

  const SeletorTemporadaPremios = () => (
    <div className="flex items-center gap-1.5 bg-[#02130e] p-1.5 rounded-xl border border-emerald-800">
      <span className="text-[10px] font-bold text-amber-400 uppercase">🗂️ Ano:</span>
      <select
        value={temporadaJogos}
        onChange={(e) => {
          const novaTemp = e.target.value;
          setTemporadaJogos(novaTemp);
          const prim = historico.find(r => r.data.endsWith(`/${novaTemp}`));
          setDataSelecionada(prim ? prim.data : '');
        }}
        className="bg-emerald-950 text-amber-300 font-bold text-xs px-2 py-1 rounded-lg border border-emerald-700 focus:outline-none"
      >
        <option value="2027">2027 (Atual)</option>
        <option value="2026">2026 (Arquivada)</option>
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#031d15] text-emerald-50 p-2 sm:p-6 font-sans flex flex-col justify-between relative">
      <canvas ref={fogosCanvasRef} className="fixed inset-0 pointer-events-none z-50" />

      <div>
        <header className="mb-6 border-b border-emerald-900/80 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo Arena Sinprovenfs" className="h-14 sm:h-16 w-auto object-contain rounded-xl bg-white p-1 shadow-md border border-emerald-700" />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-wide">ARENA SINPROVENFS</h1>
              <p className="text-emerald-400 font-bold text-xs tracking-wider uppercase">Painel Oficial de Prêmios {temporadaJogos}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-emerald-950/90 p-1 rounded-xl border border-emerald-800 text-xs sm:text-sm">
            <button onClick={() => setAba('geral')} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'geral' ? 'bg-emerald-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}>Visão Geral</button>
            <button onClick={() => setAba('jogos')} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'jogos' ? 'bg-teal-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}>⚽ Jogos da Rodada</button>
            <button onClick={() => setAba('mangabeira')} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'mangabeira' ? 'bg-emerald-600 text-white shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}>Craque (Mangabeira)</button>
            <button onClick={() => setAba('brocador')} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'brocador' ? 'bg-red-600 text-white shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}>Artilharia (Brocador)</button>
            <button onClick={() => setAba('cesar')} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'cesar' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}>Goleiros (César)</button>
            <button onClick={() => setAba('historico')} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'historico' ? 'bg-purple-600 text-white shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}>Histórico</button>
            <button onClick={() => { resetForm(); setAba('cadastrar'); }} className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'cadastrar' ? 'bg-amber-400 text-slate-950 shadow-md font-black' : 'bg-emerald-900/80 text-amber-300 hover:text-white border border-amber-500/40'}`}>➕ Cadastrar</button>
          </div>
        </header>

        {aba === 'geral' && (
          <>
            <div className="flex justify-center items-center mb-6">
              <button
                type="button"
                onClick={() => { dispararFogosEChuvaPrata(); setAba('campeoes'); }}
                className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black px-7 py-3 rounded-2xl shadow-xl shadow-amber-500/20 border-2 border-white/60 text-sm sm:text-base tracking-wide transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                👑 CAMPEÕES {temporadaJogos} 🎆
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-emerald-950/70 p-4 rounded-2xl border border-emerald-600/30 shadow-lg relative overflow-hidden">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded">Prêmio Mangabeira</span>
                <p className="text-emerald-200/70 text-xs mt-2">Líder do Ranking</p>
                <p className="text-2xl font-black text-white mt-0.5">{rankingMangabeira[0]?.nome}</p>
                <p className="text-emerald-400 font-bold text-base mt-0.5">{rankingMangabeira[0]?.pontos} <span className="text-xs font-normal text-emerald-200/60">pontos</span></p>
              </div>

              <div className="bg-emerald-950/70 p-4 rounded-2xl border border-red-500/30 shadow-lg relative overflow-hidden">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 bg-red-500/20 px-2 py-0.5 rounded">Prêmio Brocador</span>
                <p className="text-emerald-200/70 text-xs mt-2">Artilheiro Máximo</p>
                <p className="text-2xl font-black text-white mt-0.5">{rankingBrocador[0]?.nome}</p>
                <p className="text-red-400 font-bold text-base mt-0.5">{rankingBrocador[0]?.gols} <span className="text-xs font-normal text-emerald-200/60">gols</span></p>
              </div>

              <div className="bg-emerald-950/70 p-4 rounded-2xl border border-amber-500/30 shadow-lg relative overflow-hidden">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded">Prêmio César</span>
                <p className="text-emerald-200/70 text-xs mt-2">Melhor Goleiro</p>
                <p className="text-2xl font-black text-white mt-0.5">{rankingCesar[0]?.nome}</p>
                <p className="text-amber-300 font-bold text-base mt-0.5">{rankingCesar[0]?.pontos} <span className="text-xs font-normal text-emerald-200/60">pts ({rankingCesar[0]?.golsSofridos} GS)</span></p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
                <h2 className="text-lg font-bold text-white mb-1">Top 10 - Prêmio Mangabeira (Craque)</h2>
                <p className="text-emerald-200/60 text-xs mb-3">Primeiros 10 colocados na classificação geral</p>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rankingMangabeira.slice(0, 10)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#064e3b" />
                      <XAxis dataKey="nome" stroke="#a7f3d0" tick={{ fontSize: 10 }} interval={0} angle={-30} textAnchor="end" height={50} />
                      <YAxis stroke="#a7f3d0" />
                      <Tooltip contentStyle={{ backgroundColor: '#022c22', borderColor: '#065f46', borderRadius: '8px', color: '#fff' }} />
                      <Bar dataKey="pontos" name="Pontos" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
                <h2 className="text-lg font-bold text-white mb-1">Top 10 - Prêmio Brocador (Artilharia)</h2>
                <p className="text-emerald-200/60 text-xs mb-3">Primeiros 10 colocados em número de gols</p>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rankingBrocador.slice(0, 10)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#064e3b" />
                      <XAxis dataKey="nome" stroke="#a7f3d0" tick={{ fontSize: 10 }} interval={0} angle={-30} textAnchor="end" height={50} />
                      <YAxis stroke="#a7f3d0" />
                      <Tooltip contentStyle={{ backgroundColor: '#022c22', borderColor: '#065f46', borderRadius: '8px', color: '#fff' }} />
                      <Bar dataKey="gols" name="Gols" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80 mb-6">
              <h2 className="text-lg font-bold text-white mb-1">Prêmio César - Desempenho dos Goleiros</h2>
              <p className="text-emerald-200/60 text-xs mb-3">Comparativo entre Pontos obtidos vs. Gols Sofridos</p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rankingCesar}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#064e3b" />
                    <XAxis dataKey="nome" stroke="#a7f3d0" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#a7f3d0" />
                    <Tooltip contentStyle={{ backgroundColor: '#022c22', borderColor: '#065f46', borderRadius: '8px', color: '#fff' }} />
                    <Legend />
                    <Bar dataKey="pontos" name="Pontos" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="golsSofridos" name="Gols Sofridos" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex justify-center mb-6">
              <SeletorTemporadaPremios />
            </div>
          </>
        )}

        {aba === 'jogos' && (
          <div className="bg-emerald-950/60 p-2 sm:p-4 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-emerald-900/60 pb-3">
              <div>
                <h2 className="text-xl font-bold text-teal-300 flex items-center gap-1.5">⚽ Súmula e Resultados das Partidas ({temporadaJogos})</h2>
                <p className="text-emerald-200/60 text-xs">{temporadaJogos === '2026' ? 'Arquivo histórico da temporada 2026' : 'Temporada oficial 2027 em andamento'}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SeletorTemporadaPremios />
                {historicoDaTemporada.length > 0 && (
                  <div className="flex items-center gap-1.5 bg-[#02130e] p-1.5 rounded-xl border border-emerald-800">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase">📅 Data:</span>
                    <select value={rodadaAtual?.data || ''} onChange={(e) => setDataSelecionada(e.target.value)} className="bg-emerald-950 text-white font-bold text-xs px-2 py-1 rounded-lg border border-emerald-700 focus:outline-none">
                      {historicoDaTemporada.map(r => (<option key={r.data} value={r.data}>{r.data} ({r.jogos.length} {r.jogos.length > 1 ? 'partidas' : 'partida'})</option>))}
                    </select>
                  </div>
                )}
              </div>
            </div>
            {historicoDaTemporada.length === 0 ? (
              <div className="text-center py-8 bg-[#02130e]/80 rounded-xl border border-emerald-900/60">
                <p className="text-base font-bold text-emerald-300">Nenhuma rodada cadastrada em {temporadaJogos} ainda!</p>
                <p className="text-xs text-emerald-200/60 mt-1">Acesse "➕ Cadastrar" para lançar a primeira partida.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {rodadaAtual?.jogos.map((j) => {
                  const nomeGolA = j.goleiroA === "Convidado" ? "Gol. Convidado" : j.goleiroA;
                  const nomeGolB = j.goleiroB === "Convidado" ? "Gol. Convidado" : j.goleiroB;
                  const listaEscalacaoA = [{ nome: nomeGolA, tipo: 'goleiro' }, ...j.jogadoresA.map(n => ({ nome: n, tipo: 'titular' })), ...(j.substitutosA || []).map(n => ({ nome: n, tipo: 'substituto' }))];
                  const listaEscalacaoB = [{ nome: nomeGolB, tipo: 'goleiro' }, ...j.jogadoresB.map(n => ({ nome: n, tipo: 'titular' })), ...(j.substitutosB || []).map(n => ({ nome: n, tipo: 'substituto' }))];
                  const maxLinhas = Math.max(listaEscalacaoA.length, listaEscalacaoB.length, 1);
                  const getGols = (obj) => { if (!obj || !j.golsMarcados) return 0; const item = j.golsMarcados.find(g => g.jogador === obj.nome); return item ? item.quantidade : 0; };
                  return (
                    <div key={j.id} className="w-full max-w-lg mx-auto my-3 font-sans">
                      <div className="flex justify-between items-center mb-1.5 px-1">
                        <span className="text-[11px] font-black uppercase text-emerald-400 tracking-wider">{j.partida} • {rodadaAtual.data}</span>
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => handleEditarJogo(rodadaAtual.data, j)} className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full text-[10px] font-bold">✏️ Editar</button>
                          <button onClick={() => handleDeletarJogo(j.id)} className="bg-red-500/20 text-red-300 border border-red-500/40 px-2 py-0.5 rounded-full text-[10px] font-bold">🗑️ Excluir</button>
                        </div>
                      </div>
                      <div className="rounded-xl overflow-hidden shadow-2xl border border-emerald-800 bg-[#02130e]">
                        <div className="relative bg-emerald-950 border-b-2 border-emerald-700 flex items-center justify-between px-4 py-1.5">
                          <span className="font-black text-red-500 text-xs sm:text-sm uppercase">VERMELHO</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-black text-lg text-white bg-[#010a07] px-2 py-0.5 rounded border border-emerald-800">{j.golsA}</span>
                            <span className="font-extrabold text-xs text-amber-400">X</span>
                            <span className="font-black text-lg text-white bg-[#010a07] px-2 py-0.5 rounded border border-emerald-800">{j.golsB}</span>
                          </div>
                          <span className="font-black text-white text-xs sm:text-sm uppercase">BRANCO</span>
                        </div>
                        <div className="divide-y divide-emerald-900/50 bg-[#02130e]">
                          {Array.from({ length: maxLinhas }).map((_, idx) => {
                            const pA = listaEscalacaoA[idx], pB = listaEscalacaoB[idx];
                            const colsA = getGols(pA), colsB = getGols(pB);
                            return (
                              <div key={idx} className={`flex justify-between items-center px-3 py-1 text-xs ${idx % 2 === 0 ? 'bg-[#02130e]' : 'bg-[#042118]'}`}>
                                <div className="flex items-center gap-1 w-1/2 truncate">
                                  {pA && <><span className={`font-extrabold uppercase truncate ${pA.tipo === 'goleiro' ? 'text-amber-300' : 'text-emerald-100'}`}>{pA.tipo === 'goleiro' && '🧤 '}{pA.nome}{pA.tipo === 'substituto' && ' (Sub)'}</span>{colsA > 0 && <span className="bg-red-600 text-white font-black text-[9px] px-1 rounded-full">⚽ {colsA}</span>}</>}
                                </div>
                                <div className="flex items-center justify-end gap-1 w-1/2 truncate text-right">
                                  {pB && <>{colsB > 0 && <span className="bg-slate-100 text-slate-950 font-black text-[9px] px-1 rounded-full">⚽ {colsB}</span>}<span className={`font-extrabold uppercase truncate ${pB.tipo === 'goleiro' ? 'text-amber-300' : 'text-emerald-100'}`}>{pB.tipo === 'substituto' && '(Sub) '}{pB.nome}{pB.tipo === 'goleiro' && ' 🧤'}</span></>}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
{aba === 'mangabeira' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-emerald-900/60 pb-3">
              <div>
                <h2 className="text-xl font-bold text-emerald-300">🏆 Ranking Prêmio Mangabeira (Craque {temporadaJogos})</h2>
                <p className="text-emerald-200/60 text-xs">Classificação geral por pontos conquistados</p>
              </div>
              <SeletorTemporadaPremios />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-emerald-800 text-emerald-400 text-xs uppercase">
                    <th className="py-2 px-3">Pos</th>
                    <th className="py-2 px-3">Atleta</th>
                    <th className="py-2 px-3 text-right">Pontos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/50">
                  {rankingMangabeira.map((item) => (
                    <tr key={item.nome} className="hover:bg-emerald-900/30">
                      <td className="py-2 px-3 font-black text-amber-300">{item.pos}º</td>
                      <td className="py-2 px-3 font-bold text-white">{item.nome}</td>
                      <td className="py-2 px-3 text-right font-black text-emerald-400">{item.pontos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aba === 'brocador' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-emerald-900/60 pb-3">
              <div>
                <h2 className="text-xl font-bold text-red-400">⚽ Ranking Prêmio Brocador (Artilharia {temporadaJogos})</h2>
                <p className="text-emerald-200/60 text-xs">Classificação geral por gols marcados</p>
              </div>
              <SeletorTemporadaPremios />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-emerald-800 text-red-400 text-xs uppercase">
                    <th className="py-2 px-3">Pos</th>
                    <th className="py-2 px-3">Atleta</th>
                    <th className="py-2 px-3 text-right">Gols</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/50">
                  {rankingBrocador.map((item) => (
                    <tr key={item.nome} className="hover:bg-emerald-900/30">
                      <td className="py-2 px-3 font-black text-amber-300">{item.pos}º</td>
                      <td className="py-2 px-3 font-bold text-white">{item.nome}</td>
                      <td className="py-2 px-3 text-right font-black text-red-400">{item.gols}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aba === 'cesar' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-emerald-900/60 pb-3">
              <div>
                <h2 className="text-xl font-bold text-amber-300">🧤 Ranking Prêmio César (Goleiros {temporadaJogos})</h2>
                <p className="text-emerald-200/60 text-xs">Comparativo de pontos e gols sofridos</p>
              </div>
              <SeletorTemporadaPremios />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-emerald-800 text-amber-300 text-xs uppercase">
                    <th className="py-2 px-3">Pos</th>
                    <th className="py-2 px-3">Goleiro</th>
                    <th className="py-2 px-3 text-right">Pontos</th>
                    <th className="py-2 px-3 text-right">Gols Sofridos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/50">
                  {rankingCesar.map((item) => (
                    <tr key={item.nome} className="hover:bg-emerald-900/30">
                      <td className="py-2 px-3 font-black text-amber-300">{item.pos}º</td>
                      <td className="py-2 px-3 font-bold text-white">{item.nome}</td>
                      <td className="py-2 px-3 text-right font-black text-amber-400">{item.pontos}</td>
                      <td className="py-2 px-3 text-right font-bold text-red-400">{item.golsSofridos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aba === 'historico' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            <h2 className="text-xl font-bold text-purple-300 mb-4 border-b border-emerald-900/60 pb-2">📜 Histórico de Campeões</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {historicoCampeoes.map((item) => (
                <div key={item.ano} className="bg-[#02130e] p-4 rounded-xl border border-emerald-800 space-y-1.5 text-sm">
                  <h3 className="text-lg font-black text-amber-400">Temporada {item.ano}</h3>
                  <p><span className="text-emerald-400 font-bold">Prêmio Mangabeira:</span> {item.mangabeira}</p>
                  <p><span className="text-red-400 font-bold">Prêmio Brocador:</span> {item.brocador}</p>
                  <p><span className="text-amber-300 font-bold">Prêmio César:</span> {item.cesar}</p>
                  <p><span className="text-purple-300 font-bold">Time Campeão:</span> {item.timeCampeaoNome}</p>
                  <p className="text-xs text-emerald-200/70"><span className="font-bold text-emerald-300">Elenco:</span> {item.timeCampeaoElenco}</p>
                  <p className="text-xs text-emerald-200/70"><span className="font-bold text-emerald-300">Seleção:</span> {item.selecao}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {aba === 'campeoes' && (
          <div className="bg-emerald-950/70 p-6 rounded-2xl border border-amber-500/50 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-amber-300">👑 CAMPEÕES {temporadaJogos} 🎆</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-[#02130e] p-4 rounded-xl border border-emerald-600/40">
                <p className="text-xs uppercase font-bold text-emerald-400">Prêmio Mangabeira</p>
                <p className="text-xl font-black text-white mt-1">{rankingMangabeira[0]?.nome}</p>
                <p className="text-emerald-300 font-bold">{rankingMangabeira[0]?.pontos} pts</p>
              </div>
              <div className="bg-[#02130e] p-4 rounded-xl border border-red-500/40">
                <p className="text-xs uppercase font-bold text-red-400">Prêmio Brocador</p>
                <p className="text-xl font-black text-white mt-1">{rankingBrocador[0]?.nome}</p>
                <p className="text-red-300 font-bold">{rankingBrocador[0]?.gols} gols</p>
              </div>
              <div className="bg-[#02130e] p-4 rounded-xl border border-amber-500/40">
                <p className="text-xs uppercase font-bold text-amber-300">Prêmio César</p>
                <p className="text-xl font-black text-white mt-1">{rankingCesar[0]?.nome}</p>
                <p className="text-amber-300 font-bold">{rankingCesar[0]?.pontos} pts</p>
              </div>
            </div>
            <button onClick={() => setAba('geral')} className="mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2 rounded-xl text-sm">
              Voltar para Visão Geral
            </button>
          </div>
        )}

        {aba === 'cadastrar' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            {!autenticado ? (
              <form onSubmit={handleLogin} className="max-w-sm mx-auto py-8 space-y-3 text-center">
                <h2 className="text-lg font-bold text-amber-300">Área Restrita - Administrador</h2>
                <input
                  type="password"
                  value={senhaInput}
                  onChange={(e) => setSenhaInput(e.target.value)}
                  placeholder="Digite a senha"
                  className="w-full bg-[#02130e] border border-emerald-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
                <button type="submit" className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2 rounded-xl">
                  Entrar
                </button>
              </form>
            ) : (
              <form onSubmit={handleSalvarJogo} className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-emerald-800 pb-3">
                  <h2 className="text-lg font-bold text-amber-300">{jogoEditandoId ? '✏️ Editar Súmula' : '➕ Cadastrar Nova Súmula'}</h2>
                  <button type="button" onClick={resetForm} className="text-xs bg-emerald-900 hover:bg-emerald-800 text-emerald-200 px-3 py-1 rounded-lg">
                    Limpar Formulário
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs text-emerald-300 font-bold">Data da Rodada</label>
                    <input type="date" value={dataJogo} onChange={(e) => setDataJogo(e.target.value)} className="w-full bg-[#02130e] border border-emerald-700 rounded-lg px-2 py-1.5 text-white text-sm" required />
                  </div>
                  <div>
                    <label className="text-xs text-red-400 font-bold">Goleiro Vermelho</label>
                    <select value={goleiroA} onChange={(e) => setGoleiroA(e.target.value)} className="w-full bg-[#02130e] border border-emerald-700 rounded-lg px-2 py-1.5 text-white text-sm">
                      {GOLEIROS_OPCOES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-200 font-bold">Goleiro Branco</label>
                    <select value={goleiroB} onChange={(e) => setGoleiroB(e.target.value)} className="w-full bg-[#02130e] border border-emerald-700 rounded-lg px-2 py-1.5 text-white text-sm">
                      {GOLEIROS_OPCOES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#02130e] p-3 rounded-xl border border-red-500/30">
                    <h3 className="font-bold text-red-400 text-sm mb-2">Time Vermelho ({golsA} gols)</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {ASSOCIADOS_OPCOES.map(nome => {
                        const ativo = jogadoresA.includes(nome);
                        return (
                          <button key={nome} type="button" onClick={() => toggleJogador('A', nome)} className={`px-2 py-0.5 rounded text-xs font-bold border ${ativo ? 'bg-red-600 text-white border-red-400' : 'bg-emerald-950 text-emerald-200/70 border-emerald-800'}`}>
                            {nome}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="bg-[#02130e] p-3 rounded-xl border border-slate-400/30">
                    <h3 className="font-bold text-white text-sm mb-2">Time Branco ({golsB} gols)</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {ASSOCIADOS_OPCOES.map(nome => {
                        const ativo = jogadoresB.includes(nome);
                        return (
                          <button key={nome} type="button" onClick={() => toggleJogador('B', nome)} className={`px-2 py-0.5 rounded text-xs font-bold border ${ativo ? 'bg-slate-100 text-slate-950 border-white' : 'bg-emerald-950 text-emerald-200/70 border-emerald-800'}`}>
                            {nome}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="bg-[#02130e] p-3 rounded-xl border border-emerald-800">
                  <h3 className="font-bold text-emerald-300 text-sm mb-2">⚽ Marcar Gols da Partida</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {Array.from(new Set([goleiroA, ...jogadoresA, goleiroB, ...jogadoresB])).map(nome => (
                      <div key={nome} className="flex items-center justify-between bg-emerald-950/80 px-2 py-1 rounded border border-emerald-800 text-xs">
                        <span className="truncate font-bold">{nome}</span>
                        <div className="flex items-center gap-1">
                          <button type="button" onClick={() => handleGolsJogador(nome, -1)} className="bg-red-600/80 text-white w-5 h-5 rounded font-bold">-</button>
                          <span className="w-4 text-center font-black">{golsDetalhados[nome] || 0}</span>
                          <button type="button" onClick={() => handleGolsJogador(nome, 1)} className="bg-emerald-600 text-white w-5 h-5 rounded font-bold">+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2.5 rounded-xl text-sm">
                  {jogoEditandoId ? '💾 Atualizar Súmula' : '💾 Salvar Nova Súmula'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      <footer className="mt-8 text-center text-xs text-emerald-400/60 border-t border-emerald-900/80 pt-3">
        Aplicativo <span className="text-amber-300 font-extrabold">Olho no Lance</span> • Desenvolvido por <span className="text-emerald-300 font-bold">{NOME_DESENVOLVEDOR}</span>
      </footer>
    </div>
  );
}