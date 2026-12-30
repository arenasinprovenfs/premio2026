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

// ======================================================
// DADOS OFICIAIS DO TORNEIO ARENA SINPROVENFS
// ======================================================
const TORNEIO_ANOS = ['2026', '2027'];

const TORNEIO_TIMES = {
  "OLIMPO": {
    grupo: "A",
    cor: "border-orange-500/70 bg-orange-950/30",
    badge: "bg-orange-500 text-slate-950",
    elenco: ["Baianinho", "Miskinis", "Talisca", "Otaner", "Adriano", "André", "Jandir", "M. Yuri", "Gilberto"]
  },
  "BONNA MASSA": {
    grupo: "A",
    cor: "border-yellow-400/70 bg-yellow-950/30",
    badge: "bg-yellow-400 text-slate-950",
    elenco: ["Caio", "Robério", "Canário", "Nando", "Leo Vasconcelos", "Gamarra", "Vitinho", "Ricardo", "Amaury"]
  },
  "RS CONSTRUÇÕES": {
    grupo: "A",
    cor: "border-slate-300/70 bg-slate-900/50",
    badge: "bg-slate-200 text-slate-950",
    elenco: ["Joabe", "Ícaro", "Michel", "Xinha", "Reinaldo", "Raul", "Diniz", "Lucas", "Matheus"]
  },
  "ALIANÇA AUTOMÓVEIS": {
    grupo: "B",
    cor: "border-blue-500/70 bg-blue-950/30",
    badge: "bg-blue-500 text-white",
    elenco: ["Roberto", "Albino", "PJ", "R. Mateus", "Murilo", "Day", "Rodrigo", "Gutto", "Capela"]
  },
  "MM EMPLACAMENTOS": {
    grupo: "B",
    cor: "border-cyan-400/70 bg-cyan-950/30",
    badge: "bg-cyan-400 text-slate-950",
    elenco: ["Adriel", "Marcelinho", "Marcola", "Harley", "Gusta", "Morais", "Jefinho", "Neto", "Jonathan"]
  },
  "FINANCE": {
    grupo: "B",
    cor: "border-emerald-400/70 bg-emerald-950/40",
    badge: "bg-emerald-400 text-slate-950",
    elenco: ["Tellê", "Garcia", "Ballet", "Dyeggo", "Carioca", "Minuano", "Rafa", "João Alexandre", "Oliveira"]
  }
};

const TORNEIO_JOGOS_BASE = [
  { id: "g1", horario: "5:45", fase: "GRUPO A", timeA: "OLIMPO", timeB: "BONNA MASSA" },
  { id: "g2", horario: "6:15", fase: "GRUPO B", timeA: "ALIANÇA AUTOMÓVEIS", timeB: "MM EMPLACAMENTOS" },
  { id: "g3", horario: "6:45", fase: "GRUPO A", timeA: "RS CONSTRUÇÕES", timeB: "OLIMPO" },
  { id: "g4", horario: "7:15", fase: "GRUPO B", timeA: "FINANCE", timeB: "ALIANÇA AUTOMÓVEIS" },
  { id: "g5", horario: "7:45", fase: "GRUPO A", timeA: "BONNA MASSA", timeB: "RS CONSTRUÇÕES" },
  { id: "g6", horario: "8:15", fase: "GRUPO B", timeA: "MM EMPLACAMENTOS", timeB: "FINANCE" },
  { id: "s1", horario: "8:45", fase: "SEMIFINAL 1", timeA: null, timeB: null },
  { id: "s2", horario: "9:15", fase: "SEMIFINAL 2", timeA: null, timeB: null },
  { id: "f1", horario: "9:45", fase: "GRANDE FINAL", timeA: null, timeB: null }
];

const criarEstadoInicialTorneio = () => {
  const obj = {};
  TORNEIO_JOGOS_BASE.forEach(j => {
    obj[j.id] = {
      golsA: {}, golsB: {},
      amarelosA: {}, amarelosB: {},
      vermelhosA: {}, vermelhosB: {},
      encerrado: false,
      penaltisA: '', penaltisB: ''
    };
  });
  return obj;
};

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
  const [anoTorneio, setAnoTorneio] = useState('2026');
  const [subAbaAdmin, setSubAbaAdmin] = useState('sumula');
  const [historico, setHistorico] = useState([]);
  const [dataSelecionada, setDataSelecionada] = useState('');
  const [temporadaJogos, setTemporadaJogos] = useState('2027');
  const [temporada2027Finalizada, setTemporada2027Finalizada] = useState(false);

  // Banco do Histórico de Campeões no Firestore
  const [historicoCampeoesBanco, setHistoricoCampeoesBanco] = useState([]);
  const [histAno, setHistAno] = useState('2026');
  const [histMangabeira, setHistMangabeira] = useState('');
  const [histBrocador, setHistBrocador] = useState('');
  const [histCesar, setHistCesar] = useState('');
  const [histTimeNome, setHistTimeNome] = useState('');
  const [histTimeElenco, setHistTimeElenco] = useState('');
  const [histSelecao, setHistSelecao] = useState('');
  const [salvandoHist, setSalvandoHist] = useState(false);

  // Efeito de Fogos e Chuva de Prata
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

      if (vivas > 0) {
        fogosAnimRef.current = requestAnimationFrame(animar);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        fogosAnimRef.current = null;
      }
    };

    animar();
  };

  // Estado do Torneio
  const [torneioDados, setTorneioDados] = useState(criarEstadoInicialTorneio());
  const [jogoTorneioAberto, setJogoTorneioAberto] = useState(null);

  useEffect(() => {
    setJogoTorneioAberto(null);
    const unsub = onSnapshot(doc(db, "torneio", anoTorneio), (snapshot) => {
      if (snapshot.exists()) {
        setTorneioDados({ ...criarEstadoInicialTorneio(), ...snapshot.data() });
      } else {
        setTorneioDados(criarEstadoInicialTorneio());
      }
    });
    return () => unsub();
  }, [anoTorneio]);

  const salvarTorneioNoBanco = (novosDados) => {
    setTorneioDados(novosDados);
    setDoc(doc(db, "torneio", anoTorneio), novosDados).catch((err) => {
      console.error("Erro ao salvar torneio no Firestore:", err);
      alert("Erro ao sincronizar o Torneio na nuvem.");
    });
  };

  // Banco de Patrocinadores no Firestore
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
          if (!rodadasMap[jogo.dataRodada]) {
            rodadasMap[jogo.dataRodada] = [];
          }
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
    const unsub = onSnapshot(doc(db, "config", "temporadas"), (snapshot) => {
      if (snapshot.exists()) {
        setTemporada2027Finalizada(!!snapshot.data().finalizada2027);
      }
    });
    return () => unsub();
  }, []);

  const alternarFinalizacao2027 = async () => {
    const novoStatus = !temporada2027Finalizada;
    const msg = novoStatus
      ? "Tem certeza que deseja FINALIZAR a temporada 2027? O botão 'CAMPEÕES 2027' ficará visível para todos na Visão Geral!"
      : "Deseja REABRIR a temporada 2027? O botão 'CAMPEÕES 2027' será ocultado na Visão Geral.";
    if (!window.confirm(msg)) return;
    try {
      await setDoc(doc(db, "config", "temporadas"), { finalizada2027: novoStatus }, { merge: true });
      setTemporada2027Finalizada(novoStatus);
      alert(novoStatus ? "Temporada 2027 finalizada! Fogos liberados! 🎆" : "Temporada 2027 reaberta com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar status da temporada no Firestore.");
    }
  };

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "historico"), (snapshot) => {
      const lista = snapshot.docs.map(d => d.data());
      setHistoricoCampeoesBanco(lista);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "patrocinadores"), (snapshot) => {
      const lista = snapshot.docs
        .map(d => d.data())
        .sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
      setPatrocinadoresBanco(lista);
      setPatrocinadoresSelecionadosIds((prev) => {
        if (prev.length === 0 && lista.length > 0) {
          return lista.filter(p => p.ativoPadrao !== false).slice(0, 6).map(p => p.id);
        }
        return prev.filter(id => lista.some(p => p.id === id));
      });
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    const selecionados = patrocinadoresBanco.filter(p => patrocinadoresSelecionadosIds.includes(p.id));
    if (selecionados.length === 0) {
      setPatrocinadoresCarregadosImgs([]);
      return;
    }

    Promise.all(
      selecionados.map(
        (p) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = p.logoBase64;
          })
      )
    ).then((imgs) => {
      setPatrocinadoresCarregadosImgs(imgs.filter(Boolean));
    });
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

  // Estados do Gerador de Post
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

  const trocarTipoArte = (novoTipo) => {
    setTipoArte(novoTipo);
    if (novoTipo === 'reis') {
      setTituloPost('REIS DO SÁBADO');
      setSubtituloPost(FRASES_REIS[0]);
    } else {
      setTituloPost('HAT-TRICK');
      setSubtituloPost(FRASES_HATTRICK[0]);
    }
  };

  const handleUploadFotoPost = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        setFotoPostImg(img);
        setZoomFoto(1);
        setOffsetX(0);
        setOffsetY(0);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleCadastrarPatrocinador = async (e) => {
    e.preventDefault();
    if (!novoPatrocinadorNome.trim() || !novoPatrocinadorFile) {
      alert('Informe o nome e escolha a imagem da logo do patrocinador.');
      return;
    }

    setSalvandoPatrocinador(true);
    try {
      const logoBase64 = await otimizarLogoParaBanco(novoPatrocinadorFile);
      const id = `pat_${Date.now()}`;
      await setDoc(doc(db, "patrocinadores", id), {
        id,
        nome: novoPatrocinadorNome.trim(),
        logoBase64,
        ativoPadrao: true,
        ordem: patrocinadoresBanco.length + 1
      });
      setNovoPatrocinadorNome('');
      setNovoPatrocinadorFile(null);
      setPatrocinadoresSelecionadosIds(prev => [...prev, id].slice(0, 6));
      alert('Patrocinador salvo com sucesso no banco de dados!');
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar patrocinador no Firestore.');
    } finally {
      setSalvandoPatrocinador(false);
    }
  };

  const handleExcluirPatrocinador = async (id) => {
    if (!window.confirm('Remover este patrocinador permanentemente do banco?')) return;
    try {
      await deleteDoc(doc(db, "patrocinadores", id));
    } catch (err) {
      console.error(err);
      alert('Erro ao remover patrocinador.');
    }
  };

  const togglePatrocinadorNaArte = (id) => {
    setPatrocinadoresSelecionadosIds(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 6) {
        alert('Você pode exibir até 6 patrocinadores por arte.');
        return prev;
      }
      return [...prev, id];
    });
  };

  // Desenho do Canvas (1080 x 1350 px)
  useEffect(() => {
    if (aba !== 'cadastrar' || !autenticado || subAbaAdmin !== 'post') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1080;
    const H = 1350;

    ctx.clearRect(0, 0, W, H);

    const isHatTrick = tipoArte === 'hattrick';

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    if (isHatTrick) {
      bgGrad.addColorStop(0, '#2b0909');
      bgGrad.addColorStop(0.5, '#120707');
      bgGrad.addColorStop(1, '#041c14');
    } else {
      bgGrad.addColorStop(0, '#032218');
      bgGrad.addColorStop(0.5, '#01120c');
      bgGrad.addColorStop(1, '#120808');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const glowTop = ctx.createRadialGradient(W / 2, 120, 40, W / 2, 120, 620);
    glowTop.addColorStop(0, isHatTrick ? 'rgba(239, 68, 68, 0.28)' : 'rgba(16, 185, 129, 0.25)');
    glowTop.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glowTop;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 18;
    for (let i = -H; i < W + H; i += 65) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - 350, H);
      ctx.stroke();
    }
    ctx.restore();

    const headerY = 40;
    if (logoArenaImg) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(56, headerY, 108, 108, 22);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#fbbf24';
      ctx.stroke();
      ctx.drawImage(logoArenaImg, 64, headerY + 8, 92, 92);
      ctx.restore();
    }

    const textStartX = logoArenaImg ? 182 : 56;
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 37px system-ui, -apple-system, sans-serif';
    ctx.fillText('ARENA SINPROVENFS', textStartX, headerY + 66);

    ctx.save();
    const badgeW = 390;
    const badgeH = 58;
    const badgeX = W - badgeW - 56;
    const badgeY = headerY + 25;
    ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fcd34d';
    ctx.font = '900 25px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(dataPostTexto.toUpperCase(), badgeX + badgeW / 2, badgeY + 38);
    ctx.restore();

    const frameX = 56;
    const frameY = 174;
    const frameW = W - 112;
    const frameH = 852;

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

      const imgVignette = ctx.createLinearGradient(0, frameY + frameH - 140, 0, frameY + frameH);
      imgVignette.addColorStop(0, 'rgba(2, 19, 14, 0)');
      imgVignette.addColorStop(1, 'rgba(2, 19, 14, 0.85)');
      ctx.fillStyle = imgVignette;
      ctx.fillRect(frameX, frameY + frameH - 140, frameW, 140);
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

    const bannerX = 165;
    const bannerW = W - 330;
    const bannerH = isHatTrick ? 142 : 122;
    const bannerY = isHatTrick ? 992 : 1012;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;

    const bannerGrad = ctx.createLinearGradient(bannerX, bannerY, bannerX + bannerW, bannerY + bannerH);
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
    ctx.roundRect(bannerX, bannerY, bannerW, bannerH, 18);
    ctx.fill();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();
    ctx.restore();

    ctx.save();
    const tagW = isHatTrick ? 290 : 230;
    const tagH = 26;
    const tagX = W / 2 - tagW / 2;
    const tagY = bannerY - 13;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.roundRect(tagX, tagY, tagW, tagH, 13);
    ctx.fill();

    ctx.fillStyle = '#02130e';
    ctx.font = '900 14px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      isHatTrick ? `⚽ ARTILHEIRO DA PARTIDA • ${golsHatTrick} GOLS` : '👑 DESTAQUES DA ARENA',
      W / 2,
      tagY + 18
    );
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 8;

    if (isHatTrick) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 28px system-ui, -apple-system, sans-serif';
      ctx.fillText((tituloPost || 'HAT-TRICK').toUpperCase(), W / 2, bannerY + 42);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 46px system-ui, -apple-system, sans-serif';
      ctx.fillText((jogadorHatTrick || 'ATLETA').toUpperCase(), W / 2, bannerY + 90);

      ctx.fillStyle = '#fde68a';
      ctx.font = '700 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(`“${subtituloPost || FRASES_HATTRICK[0]}”`, W / 2, bannerY + 124);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 46px system-ui, -apple-system, sans-serif';
      ctx.fillText((tituloPost || 'REIS DO SÁBADO').toUpperCase(), W / 2, bannerY + 60);

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bannerX + 80, bannerY + 75);
      ctx.lineTo(bannerX + bannerW - 80, bannerY + 75);
      ctx.stroke();

      ctx.fillStyle = '#fde68a';
      ctx.font = '700 21px system-ui, -apple-system, sans-serif';
      ctx.fillText(`“${subtituloPost || FRASES_REIS[0]}”`, W / 2, bannerY + 104);
    }
    ctx.restore();

    const sponsorAreaY = 1158;
    const sponsorAreaH = 152;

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
      const maxLogoH = 90;
      const maxLogoW = slotW - 24;

      patrocinadoresCarregadosImgs.forEach((img, index) => {
        const ratio = Math.min(maxLogoW / img.width, maxLogoH / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        const x = 80 + slotW * index + (slotW - w) / 2;
        const y = sponsorAreaY + 38 + (maxLogoH - h) / 2;
        ctx.drawImage(img, x, y, w, h);
      });
    } else {
      const slots = 5;
      const innerW = W - 160;
      const slotW = innerW / slots;
      for (let i = 0; i < slots; i++) {
        const sx = 80 + slotW * i + 10;
        const sw = slotW - 20;
        const sy = sponsorAreaY + 38;
        const sh = 92;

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
  }, [
    aba,
    autenticado,
    subAbaAdmin,
    tipoArte,
    fotoPostImg,
    logoArenaImg,
    patrocinadoresCarregadosImgs,
    tituloPost,
    subtituloPost,
    dataPostTexto,
    jogadorHatTrick,
    golsHatTrick,
    zoomFoto,
    offsetX,
    offsetY
  ]);

  const handleBaixarPost = () => {
    const canvas = canvasRef.current;
    if (!canvas || gerandoImagem) return;

    setGerandoImagem(true);
    const nomeArquivo =
      tipoArte === 'hattrick'
        ? `hat-trick-${jogadorHatTrick.toLowerCase().replace(/\s+/g, '-')}-arena-sinprovenfs.png`
        : `reis-do-sabado-arena-sinprovenfs.png`;

    canvas.toBlob((blob) => {
      setGerandoImagem(false);
      if (!blob) {
        alert('Não foi possível gerar o arquivo da imagem. Tente usar uma foto menor.');
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.style.display = 'none';
      link.href = url;
      link.download = nomeArquivo;

      document.body.appendChild(link);
      link.click();

      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 2000);
    }, 'image/png');
  };

  const handleAbrirImagemCelular = () => {
    const canvas = canvasRef.current;
    if (!canvas || gerandoImagem) return;

    setGerandoImagem(true);
    canvas.toBlob((blob) => {
      setGerandoImagem(false);
      if (!blob) {
        alert('Não foi possível preparar a imagem.');
        return;
      }

      const url = URL.createObjectURL(blob);
      const novaAba = window.open(url, '_blank');
      if (!novaAba) {
        window.location.href = url;
      }
    }, 'image/png');
  };

  useEffect(() => {
    const listaTimeA = Array.from(new Set([goleiroA, ...jogadoresA, ...(substitutosA || []), `⚠️ Gol Contra (Time Vermelho)`]));
    const listaTimeB = Array.from(new Set([goleiroB, ...jogadoresB, ...(substitutosB || []), `⚠️ Gol Contra (Time Branco)`]));

    let totalA = 0;
    let totalB = 0;

    listaTimeA.forEach(nome => {
      if (golsDetalhados[nome]) totalA += golsDetalhados[nome];
    });

    listaTimeB.forEach(nome => {
      if (golsDetalhados[nome]) totalB += golsDetalhados[nome];
    });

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
    if (senhaInput === 'sinprovenfs2026') {
      setAutenticado(true);
    } else {
      alert('Senha incorreta!');
    }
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
    setGolsDetalhados(prev => {
      const atual = prev[nome] || 0;
      const novo = Math.max(0, atual + delta);
      return { ...prev, [nome]: novo };
    });
  };

  const handleEditarJogo = (dataRodada, jogo) => {
    if (!autenticado) {
      setSubAbaAdmin('sumula');
      setAba('cadastrar');
      alert('Por favor, faça login como administrador na aba Cadastrar para editar partidas.');
      return;
    }

    const partes = dataRodada.split('/');
    if (partes.length === 3) {
      setDataJogo(`${partes[2]}-${partes[1]}-${partes[0]}`);
    }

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
    if (jogo.golsMarcados) {
      jogo.golsMarcados.forEach(g => {
        mapGols[g.jogador] = g.quantidade;
      });
    }
    setGolsDetalhados(mapGols);

    setSubAbaAdmin('sumula');
    setAba('cadastrar');
  };

  const handleDeletarJogo = async (idJogo) => {
    if (!autenticado) {
      setSubAbaAdmin('sumula');
      setAba('cadastrar');
      alert('Por favor, faça login como administrador na aba Cadastrar para excluir partidas.');
      return;
    }

    if (window.confirm('Tem certeza de que deseja excluir esta súmula permanentemente?')) {
      try {
        await deleteDoc(doc(db, "partidas", idJogo));
        alert('Súmula excluída com sucesso!');
      } catch (err) {
        console.error(err);
        alert('Erro ao excluir a súmula no Firestore.');
      }
    }
  };

  const handleSalvarJogo = async (e) => {
    e.preventDefault();
    const dataFormatada = dataJogo.split('-').reverse().join('/');
    
    const golsMarcadosArray = Object.entries(golsDetalhados)
      .filter(([_, q]) => q > 0)
      .map(([jogador, quantidade]) => ({ jogador, quantidade }));

    const idJogo = jogoEditandoId || `j_${Date.now()}`;
    
    let rodadaExistente = historico.find(r => r.data === dataFormatada);
    const numPartida = rodadaExistente ? rodadaExistente.jogos.length + 1 : 1;

    const jogoObjeto = {
      id: idJogo,
      dataRodada: dataFormatada,
      partida: `PARTIDA ${String(numPartida).padStart(2, '0')}`,
      timeA: `Time Vermelho`,
      timeB: `Time Branco`,
      golsA: Number(golsA),
      golsB: Number(golsB),
      goleiroA: goleiroA === "Convidado" ? "Gol. Convidado" : goleiroA,
      goleiroB: goleiroB === "Convidado" ? "Gol. Convidado" : goleiroB,
      jogadoresA,
      jogadoresB,
      substitutosA,
      substitutosB,
      golsMarcados: golsMarcadosArray
    };

    try {
      await setDoc(doc(db, "partidas", idJogo), jogoObjeto);
      alert(jogoEditandoId ? 'Súmula atualizada no Cloud Firestore!' : 'Nova partida salva no Cloud Firestore!');
      const anoSalvo = dataFormatada.split('/')[2];
      if (anoSalvo === '2026' || anoSalvo === '2027') {
        setTemporadaJogos(anoSalvo);
      }
      setDataSelecionada(dataFormatada);
      resetForm();
      setAba('jogos');
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar no Firestore!');
    }
  };

  const calcularRankings = () => {
    let mangabeira = temporadaJogos === '2026'
      ? JSON.parse(JSON.stringify(dadosMangabeiraBase))
      : ASSOCIADOS_OPCOES.filter(n => n !== "Convidado").map(nome => ({ nome, pontos: 0 }));

    let brocador = temporadaJogos === '2026'
      ? JSON.parse(JSON.stringify(dadosBrocadorBase))
      : [
          ...ASSOCIADOS_OPCOES.filter(n => n !== "Convidado"),
          ...GOLEIROS_OPCOES.filter(n => n !== "Gol. Convidado")
        ].map(nome => ({ nome, gols: 0 }));

    let cesar = temporadaJogos === '2026'
      ? JSON.parse(JSON.stringify(dadosCesarBase))
      : GOLEIROS_OPCOES.filter(n => n !== "Gol. Convidado").map(nome => ({ nome, pontos: 0, golsSofridos: 0 }));

    historico
      .filter(r => r.data.endsWith(`/${temporadaJogos}`))
      .forEach(r => {
        r.jogos.forEach(j => {
          const ptsA = j.golsA > j.golsB ? 3 : (j.golsA === j.golsB ? 1 : 0);
          const ptsB = j.golsB > j.golsA ? 3 : (j.golsA === j.golsB ? 1 : 0);

          j.jogadoresA.forEach(nome => {
            if (nome !== "Convidado") {
              let p = mangabeira.find(x => x.nome === nome);
              if (p) p.pontos += ptsA;
              else mangabeira.push({ nome, pontos: ptsA });
            }
          });

          j.jogadoresB.forEach(nome => {
            if (nome !== "Convidado") {
              let p = mangabeira.find(x => x.nome === nome);
              if (p) p.pontos += ptsB;
              else mangabeira.push({ nome, pontos: ptsB });
            }
          });

          j.golsMarcados.forEach(g => {
            if (
              g.jogador !== "Convidado" &&
              g.jogador !== "Gol. Convidado" &&
              !g.jogador.includes("Gol Contra")
            ) {
              let p = brocador.find(x => x.nome === g.jogador);
              if (p) {
                p.gols += g.quantidade;
              } else {
                brocador.push({ nome: g.jogador, gols: g.quantidade });
              }
            }
          });

          if (j.goleiroA !== "Convidado" && j.goleiroA !== "Gol. Convidado") {
            let golA = cesar.find(x => x.nome === j.goleiroA);
            if (golA) {
              golA.golsSofridos += j.golsB;
              golA.pontos += ptsA;
            }
          }

          if (j.goleiroB !== "Convidado" && j.goleiroB !== "Gol. Convidado") {
            let golB = cesar.find(x => x.nome === j.goleiroB);
            if (golB) {
              golB.golsSofridos += j.golsA;
              golB.pontos += ptsB;
            }
          }
        });
      });

    return {
      mangabeira: mangabeira.sort((a, b) => b.pontos - a.pontos).map((item, i) => ({ ...item, pos: i + 1 })),
      brocador: brocador.sort((a, b) => b.gols - a.gols).map((item, i) => ({ ...item, pos: i + 1 })),
      cesar: cesar.sort((a, b) => b.pontos - a.pontos).map((item, i) => ({ ...item, pos: i + 1 }))
    };
  };

  const { mangabeira: rankingMangabeira, brocador: rankingBrocador, cesar: rankingCesar } = calcularRankings();

  const calcularEstatisticasAvancadas = () => {
    const rodadasTemp = historico
      .filter(r => r.data.endsWith(`/${temporadaJogos}`))
      .sort((a, b) => {
        const [dA, mA, yA] = a.data.split('/').map(Number);
        const [dB, mB, yB] = b.data.split('/').map(Number);
        return new Date(yA, mA - 1, dA) - new Date(yB, mB - 1, dB);
      });

    const jogadoresMap = {};
    const duplasMap = {};
    let totalPartidas = 0;
    let totalGolsGeral = 0;
    let maiorGoleada = null;
    let partidaMaisGols = null;

    const getJog = (nome) => {
      if (!jogadoresMap[nome]) {
        jogadoresMap[nome] = {
          nome,
          jogos: 0,
          vitorias: 0,
          empates: 0,
          derrotas: 0,
          pontos: 0,
          gols: 0,
          dobradinhas: 0,
          hatTricks: 0,
          resultados: [] // 'V', 'E', 'D' em ordem cronológica
        };
      }
      return jogadoresMap[nome];
    };

    rodadasTemp.forEach(r => {
      r.jogos.forEach(j => {
        totalPartidas += 1;
        const somaGols = (j.golsA || 0) + (j.golsB || 0);
        const diffGols = Math.abs((j.golsA || 0) - (j.golsB || 0));
        totalGolsGeral += somaGols;

        if (!maiorGoleada || diffGols > maiorGoleada.diff || (diffGols === maiorGoleada.diff && somaGols > maiorGoleada.total)) {
          maiorGoleada = {
            data: r.data,
            partida: j.partida,
            placar: `${j.golsA} x ${j.golsB}`,
            vencedor: j.golsA > j.golsB ? 'Time Vermelho' : (j.golsB > j.golsA ? 'Time Branco' : 'Empate'),
            diff: diffGols,
            total: somaGols
          };
        }

        if (!partidaMaisGols || somaGols > partidaMaisGols.total) {
          partidaMaisGols = {
            data: r.data,
            partida: j.partida,
            placar: `${j.golsA} x ${j.golsB}`,
            total: somaGols
          };
        }

        const resA = j.golsA > j.golsB ? 'V' : (j.golsA === j.golsB ? 'E' : 'D');
        const resB = j.golsB > j.golsA ? 'V' : (j.golsA === j.golsB ? 'E' : 'D');
        const ptsA = resA === 'V' ? 3 : (resA === 'E' ? 1 : 0);
        const ptsB = resB === 'V' ? 3 : (resB === 'E' ? 1 : 0);

        const timeA = (j.jogadoresA || []).filter(n => n && n !== "Convidado");
        const timeB = (j.jogadoresB || []).filter(n => n && n !== "Convidado");

        const processarTime = (lista, res, pts) => {
          lista.forEach(nome => {
            const p = getJog(nome);
            p.jogos += 1;
            p.pontos += pts;
            if (res === 'V') p.vitorias += 1;
            else if (res === 'E') p.empates += 1;
            else p.derrotas += 1;
            p.resultados.push(res);
          });

          for (let i = 0; i < lista.length; i++) {
            for (let k = i + 1; k < lista.length; k++) {
              const par = [lista[i], lista[k]].sort().join(' & ');
              if (!duplasMap[par]) {
                duplasMap[par] = { dupla: par, jogos: 0, vitorias: 0, empates: 0, derrotas: 0, pontos: 0 };
              }
              duplasMap[par].jogos += 1;
              duplasMap[par].pontos += pts;
              if (res === 'V') duplasMap[par].vitorias += 1;
              else if (res === 'E') duplasMap[par].empates += 1;
              else duplasMap[par].derrotas += 1;
            }
          }
        };

        processarTime(timeA, resA, ptsA);
        processarTime(timeB, resB, ptsB);

        (j.golsMarcados || []).forEach(g => {
          if (g.jogador && g.jogador !== "Convidado" && g.jogador !== "Gol. Convidado" && !g.jogador.includes("Gol Contra")) {
            const p = getJog(g.jogador);
            p.gols += g.quantidade;
            if (g.quantidade === 2) p.dobradinhas += 1;
            if (g.quantidade >= 3) p.hatTricks += 1;
          }
        });
      });
    });

    const jogadores = Object.values(jogadoresMap).map(p => {
      const aproveitamento = p.jogos > 0 ? Math.round((p.pontos / (p.jogos * 3)) * 100) : 0;
      const mediaGols = p.jogos > 0 ? Number((p.gols / p.jogos).toFixed(2)) : 0;

      // Sequência atual (a partir do último jogo para trás)
      let invencibilidadeAtual = 0;
      let vitoriasSeguidasAtual = 0;
      let derrotasSeguidasAtual = 0;
      for (let i = p.resultados.length - 1; i >= 0; i--) {
        if (p.resultados[i] !== 'D') invencibilidadeAtual += 1;
        else break;
      }
      for (let i = p.resultados.length - 1; i >= 0; i--) {
        if (p.resultados[i] === 'V') vitoriasSeguidasAtual += 1;
        else break;
      }
      for (let i = p.resultados.length - 1; i >= 0; i--) {
        if (p.resultados[i] === 'D') derrotasSeguidasAtual += 1;
        else break;
      }

      // Recordes históricos no período (mesmo que já tenham zerado)
      let maiorSeqDerrotas = 0;
      let contadorTempD = 0;
      let maiorSeqInvencibilidade = 0;
      let contadorTempInv = 0;
      let maiorSeqVitorias = 0;
      let contadorTempV = 0;

      for (let i = 0; i < p.resultados.length; i++) {
        const res = p.resultados[i];
        if (res === 'D') {
          contadorTempD += 1;
          if (contadorTempD > maiorSeqDerrotas) maiorSeqDerrotas = contadorTempD;
          contadorTempInv = 0;
          contadorTempV = 0;
        } else {
          contadorTempD = 0;
          contadorTempInv += 1;
          if (contadorTempInv > maiorSeqInvencibilidade) maiorSeqInvencibilidade = contadorTempInv;
          if (res === 'V') {
            contadorTempV += 1;
            if (contadorTempV > maiorSeqVitorias) maiorSeqVitorias = contadorTempV;
          } else {
            contadorTempV = 0;
          }
        }
      }

      return {
        ...p,
        aproveitamento,
        mediaGols,
        invencibilidadeAtual,
        vitoriasSeguidasAtual,
        derrotasSeguidasAtual,
        maiorSeqDerrotas,
        maiorSeqInvencibilidade,
        maiorSeqVitorias
      };
    });

    const maisFominha = [...jogadores].sort((a, b) => b.jogos - a.jogos || b.vitorias - a.vitorias)[0] || null;
    const maisVitorias = [...jogadores].sort((a, b) => b.vitorias - a.vitorias || b.aproveitamento - a.aproveitamento)[0] || null;
    const melhorAproveitamento = [...jogadores].sort((a, b) => b.aproveitamento - a.aproveitamento || b.jogos - a.jogos);
    const melhorMediaGols = [...jogadores].sort((a, b) => b.mediaGols - a.mediaGols || b.gols - a.gols);
    const topInvencibilidade = [...jogadores]
      .filter(p => p.maiorSeqInvencibilidade > 0)
      .sort((a, b) => b.maiorSeqInvencibilidade - a.maiorSeqInvencibilidade || b.maiorSeqVitorias - a.maiorSeqVitorias || b.invencibilidadeAtual - a.invencibilidadeAtual);
    const topDerrotasSeguidas = [...jogadores]
      .filter(p => p.maiorSeqDerrotas > 0)
      .sort((a, b) => b.maiorSeqDerrotas - a.maiorSeqDerrotas || b.derrotasSeguidasAtual - a.derrotasSeguidasAtual || b.derrotas - a.derrotas);
    const topHatTricks = [...jogadores]
      .filter(p => p.hatTricks > 0 || p.dobradinhas > 0)
      .sort((a, b) => b.hatTricks - a.hatTricks || b.dobradinhas - a.dobradinhas || b.gols - a.gols);

    const topDuplas = Object.values(duplasMap)
      .map(d => ({
        ...d,
        aproveitamento: d.jogos > 0 ? Math.round((d.pontos / (d.jogos * 3)) * 100) : 0
      }))
      .sort((a, b) => b.vitorias - a.vitorias || b.aproveitamento - a.aproveitamento || b.jogos - a.jogos);

    const mediaGolsPorPartida = totalPartidas > 0 ? (totalGolsGeral / totalPartidas).toFixed(2) : '0.00';

    return {
      totalPartidas,
      totalGolsGeral,
      mediaGolsPorPartida,
      maiorGoleada,
      partidaMaisGols,
      maisFominha,
      maisVitorias,
      jogadores,
      melhorAproveitamento,
      melhorMediaGols,
      topInvencibilidade,
      topDerrotasSeguidas,
      topHatTricks,
      topDuplas
    };
  };

  const estatisticas = calcularEstatisticasAvancadas();

  // Mescla histórico base (2021-2025) com o Firestore e ordena do ano mais recente para o mais antigo
  const historicoMapa = {};
  historicoCampeoesBase.forEach(item => {
    historicoMapa[String(item.ano)] = item;
  });
  historicoCampeoesBanco.forEach(item => {
    historicoMapa[String(item.ano)] = item;
  });
  const historicoCampeoes = Object.values(historicoMapa).sort((a, b) => Number(b.ano) - Number(a.ano));

  // Funções do Cadastro / Edição de Histórico
  const limparFormHistorico = () => {
    setHistAno('');
    setHistMangabeira('');
    setHistBrocador('');
    setHistCesar('');
    setHistTimeNome('');
    setHistTimeElenco('');
    setHistSelecao('');
  };

  const preencherFormHistorico = (item) => {
    setHistAno(String(item.ano));
    setHistMangabeira(item.mangabeira || '');
    setHistBrocador(item.brocador || '');
    setHistCesar(item.cesar || '');
    setHistTimeNome(item.timeCampeaoNome || '');
    setHistTimeElenco(item.timeCampeaoElenco || '');
    setHistSelecao(item.selecao || '');
    setSubAbaAdmin('historico');
    setAba('cadastrar');
  };

  const puxarCampeoesAtuaisParaHistorico = () => {
    const maxPtsM = rankingMangabeira[0]?.pontos ?? 0;
    const campM = rankingMangabeira.filter(p => p.pontos === maxPtsM).map(p => `${p.nome} (${p.pontos} pts)`).join(' / ');

    const maxGolsB = rankingBrocador[0]?.gols ?? 0;
    const campB = rankingBrocador.filter(p => p.gols === maxGolsB).map(p => `${p.nome} (${p.gols} Gols)`).join(' / ');

    const maxPtsC = rankingCesar[0]?.pontos ?? 0;
    const campC = rankingCesar.filter(p => p.pontos === maxPtsC).map(p => `${p.nome} (${p.pontos} pts)`).join(' / ');

    const corte7 = rankingMangabeira[6]?.pontos ?? 0;
    const nomesGol = rankingCesar.filter(p => p.pontos === maxPtsC).map(p => p.nome);
    const nomesLinha = rankingMangabeira.filter(p => p.pontos >= corte7).map(p => p.nome);

    setHistAno(temporadaJogos);
    setHistMangabeira(campM);
    setHistBrocador(campB);
    setHistCesar(campC);
    setHistSelecao([...nomesGol, ...nomesLinha].join(', '));
  };

  const handleSalvarHistorico = async (e) => {
    e.preventDefault();
    const anoNum = Number(histAno);
    if (!anoNum || anoNum < 2000) {
      alert('Informe um ano válido (ex: 2026).');
      return;
    }

    setSalvandoHist(true);
    try {
      await setDoc(doc(db, "historico", String(anoNum)), {
        ano: anoNum,
        mangabeira: histMangabeira.trim() || "Não Houve",
        brocador: histBrocador.trim() || "Não Houve",
        cesar: histCesar.trim() || "Não Houve",
        timeCampeaoNome: histTimeNome.trim() || "A Definir",
        timeCampeaoElenco: histTimeElenco.trim() || "A Definir",
        selecao: histSelecao.trim() || "Não Houve"
      });
      alert(`Edição ${anoNum} salva no Histórico com sucesso!`);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar edição no Firestore.');
    } finally {
      setSalvandoHist(false);
    }
  };

  const handleExcluirHistorico = async (ano) => {
    if (!window.confirm(`Remover a Edição ${ano} salva no banco?`)) return;
    try {
      await deleteDoc(doc(db, "historico", String(ano)));
    } catch (err) {
      console.error(err);
      alert('Erro ao excluir do Firestore.');
    }
  };

  // ======================================================
  // CÁLCULOS DINÂMICOS DO TORNEIO (FIRESTORE)
  // ======================================================
  const somarMapa = (mapa) => Object.values(mapa || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);

  const alterarStatTorneio = (jogoId, tipo, lado, jogador, delta) => {
    if (!autenticado) return;
    const campo = `${tipo}${lado}`;
    const atual = torneioDados[jogoId] || {
      golsA: {}, golsB: {},
      amarelosA: {}, amarelosB: {},
      vermelhosA: {}, vermelhosB: {},
      encerrado: false, penaltisA: '', penaltisB: ''
    };
    const novoVal = Math.max(0, (atual[campo]?.[jogador] || 0) + delta);
    salvarTorneioNoBanco({
      ...torneioDados,
      [jogoId]: {
        ...atual,
        [campo]: {
          ...atual[campo],
          [jogador]: novoVal
        }
      }
    });
  };

  const toggleEncerrarJogoTorneio = (jogoId) => {
    if (!autenticado) return;
    salvarTorneioNoBanco({
      ...torneioDados,
      [jogoId]: {
        ...torneioDados[jogoId],
        encerrado: !torneioDados[jogoId]?.encerrado
      }
    });
  };

  const resetarTorneio = () => {
    if (!autenticado) return;
    if (window.confirm(`Tem certeza que deseja zerar todos os placares e cartões da Edição ${anoTorneio}?`)) {
      salvarTorneioNoBanco(criarEstadoInicialTorneio());
      setJogoTorneioAberto(null);
    }
  };

  const calcularEstatisticasTorneio = () => {
    const tabela = {};
    Object.entries(TORNEIO_TIMES).forEach(([nome, info]) => {
      tabela[nome] = {
        nome,
        grupo: info.grupo,
        pts: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0, ca: 0, cv: 0
      };
    });

    const artilhariaMap = {};

    TORNEIO_JOGOS_BASE.filter(j => j.id.startsWith('g')).forEach(j => {
      const d = torneioDados[j.id];
      if (!d) return;
      const gA = somarMapa(d.golsA);
      const gB = somarMapa(d.golsB);
      const caA = somarMapa(d.amarelosA);
      const caB = somarMapa(d.amarelosB);
      const cvA = somarMapa(d.vermelhosA);
      const cvB = somarMapa(d.vermelhosB);

      tabela[j.timeA].ca += caA;
      tabela[j.timeA].cv += cvA;
      tabela[j.timeB].ca += caB;
      tabela[j.timeB].cv += cvB;

      const temPlacar = gA > 0 || gB > 0;
      if (d.encerrado || temPlacar) {
        const tA = tabela[j.timeA];
        const tB = tabela[j.timeB];
        tA.j += 1; tB.j += 1;
        tA.gp += gA; tA.gc += gB;
        tB.gp += gB; tB.gc += gA;
        if (gA > gB) {
          tA.v += 1; tA.pts += 3; tB.d += 1;
        } else if (gB > gA) {
          tB.v += 1; tB.pts += 3; tA.d += 1;
        } else {
          tA.e += 1; tB.e += 1; tA.pts += 1; tB.pts += 1;
        }
        tA.sg = tA.gp - tA.gc;
        tB.sg = tB.gp - tB.gc;
      }

      Object.entries(d.golsA || {}).forEach(([jog, q]) => {
        if (q > 0 && !jog.includes('Contra')) {
          const k = `${jog}__${j.timeA}`;
          artilhariaMap[k] = (artilhariaMap[k] || { nome: jog, time: j.timeA, gols: 0 });
          artilhariaMap[k].gols += q;
        }
      });
      Object.entries(d.golsB || {}).forEach(([jog, q]) => {
        if (q > 0 && !jog.includes('Contra')) {
          const k = `${jog}__${j.timeB}`;
          artilhariaMap[k] = (artilhariaMap[k] || { nome: jog, time: j.timeB, gols: 0 });
          artilhariaMap[k].gols += q;
        }
      });
    });

    const ordenarGrupo = (g) => Object.values(tabela)
      .filter(t => t.grupo === g)
      .sort((a, b) =>
        b.pts - a.pts ||
        b.v - a.v ||
        b.sg - a.sg ||
        b.gp - a.gp ||
        a.gc - b.gc ||
        a.ca - b.ca ||
        a.cv - b.cv
      );

    const grupoA = ordenarGrupo('A');
    const grupoB = ordenarGrupo('B');

    const jogosGrupoAEncerrados = TORNEIO_JOGOS_BASE.filter(j => j.fase === 'GRUPO A').every(j => torneioDados[j.id]?.encerrado);
    const jogosGrupoBEncerrados = TORNEIO_JOGOS_BASE.filter(j => j.fase === 'GRUPO B').every(j => torneioDados[j.id]?.encerrado);

    const semi1TimeA = grupoA[0]?.nome || '1º Grupo A';
    const semi1TimeB = grupoB[1]?.nome || '2º Grupo B';
    const semi2TimeA = grupoB[0]?.nome || '1º Grupo B';
    const semi2TimeB = grupoA[1]?.nome || '2º Grupo A';

    const getVencedorMataMata = (id, tA, tB) => {
      const d = torneioDados[id];
      if (!d) return null;
      const gA = somarMapa(d.golsA);
      const gB = somarMapa(d.golsB);
      if (gA > gB) return tA;
      if (gB > gA) return tB;
      if (d.encerrado && d.penaltisA !== '' && d.penaltisB !== '') {
        const pA = Number(d.penaltisA);
        const pB = Number(d.penaltisB);
        if (pA !== pB) return pA > pB ? tA : tB;
      }
      return null;
    };

    const vencSemi1 = getVencedorMataMata('s1', semi1TimeA, semi1TimeB);
    const vencSemi2 = getVencedorMataMata('s2', semi2TimeA, semi2TimeB);
    const finalTimeA = vencSemi1 || 'Vencedor Semi 1';
    const finalTimeB = vencSemi2 || 'Vencedor Semi 2';
    const campeao = getVencedorMataMata('f1', finalTimeA, finalTimeB);

    [
      { id: 's1', tA: semi1TimeA, tB: semi1TimeB },
      { id: 's2', tA: semi2TimeA, tB: semi2TimeB },
      { id: 'f1', tA: finalTimeA, tB: finalTimeB }
    ].forEach(({ id, tA, tB }) => {
      const d = torneioDados[id];
      if (!d) return;
      Object.entries(d.golsA || {}).forEach(([jog, q]) => {
        if (q > 0 && !jog.includes('Contra') && TORNEIO_TIMES[tA]) {
          const k = `${jog}__${tA}`;
          artilhariaMap[k] = (artilhariaMap[k] || { nome: jog, time: tA, gols: 0 });
          artilhariaMap[k].gols += q;
        }
      });
      Object.entries(d.golsB || {}).forEach(([jog, q]) => {
        if (q > 0 && !jog.includes('Contra') && TORNEIO_TIMES[tB]) {
          const k = `${jog}__${tB}`;
          artilhariaMap[k] = (artilhariaMap[k] || { nome: jog, time: tB, gols: 0 });
          artilhariaMap[k].gols += q;
        }
      });
    });

    const artilharia = Object.values(artilhariaMap).sort((a, b) => b.gols - a.gols);

    return {
      grupoA, grupoB, artilharia,
      semi1TimeA, semi1TimeB, semi2TimeA, semi2TimeB,
      finalTimeA, finalTimeB, campeao,
      jogosGrupoAEncerrados, jogosGrupoBEncerrados
    };
  };

  const torneioStats = calcularEstatisticasTorneio();

  // Print da Aba Campeões
  const gerarCanvasCampeoes = () => {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const maxPtsMangabeira = rankingMangabeira[0]?.pontos ?? 0;
    const campeoesMangabeira = rankingMangabeira.filter(p => p.pontos === maxPtsMangabeira);
    const maxGolsBrocador = rankingBrocador[0]?.gols ?? 0;
    const campeoesBrocador = rankingBrocador.filter(p => p.gols === maxGolsBrocador);
    const maxPtsCesar = rankingCesar[0]?.pontos ?? 0;
    const campeoesCesar = rankingCesar.filter(p => p.pontos === maxPtsCesar);
    const corte7Pontos = rankingMangabeira[6]?.pontos ?? 0;
    const selecaoLinha = rankingMangabeira.filter(p => p.pontos >= corte7Pontos);

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#032218');
    bgGrad.addColorStop(0.5, '#01120c');
    bgGrad.addColorStop(1, '#021a12');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W / 2, 110, 40, W / 2, 110, 560);
    glow.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    if (logoArenaImg) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(56, 42, 92, 92, 18);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#fbbf24';
      ctx.stroke();
      ctx.drawImage(logoArenaImg, 63, 49, 78, 78);
      ctx.restore();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(W / 2 - 205, 42, 410, 38, 19);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fcd34d';
    ctx.font = '900 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(`🏆 ENCERRAMENTO DA TEMPORADA ${temporadaJogos}`, W / 2, 67);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px system-ui, -apple-system, sans-serif';
    ctx.fillText('GALERIA DOS CAMPEÕES', W / 2, 134);
    ctx.fillStyle = '#a7f3d0';
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('Arena Sinprovenfs • Vencedores Oficiais', W / 2, 168);

    const cardsY = 215;
    const cardW = 306;
    const cardH = 315;
    const gap = 25;
    const startX = (W - (cardW * 3 + gap * 2)) / 2;

    const desenharTrofeu = (x, titulo, sub, nomes, valorTexto, corBorda, corFundo, corTexto, emoji) => {
      ctx.save();
      ctx.fillStyle = corFundo;
      ctx.strokeStyle = corBorda;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(x, cardsY, cardW, cardH, 24);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '48px system-ui, sans-serif';
      ctx.fillText(emoji, x + cardW / 2, cardsY + 64);

      ctx.fillStyle = corTexto;
      ctx.font = '900 18px system-ui, sans-serif';
      ctx.fillText(titulo, x + cardW / 2, cardsY + 102);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 14px system-ui, sans-serif';
      ctx.fillText(sub, x + cardW / 2, cardsY + 126);

      ctx.fillStyle = '#ffffff';
      const qtd = nomes.length;
      const fontNome = qtd === 1 ? 30 : 22;
      ctx.font = `900 ${fontNome}px system-ui, sans-serif`;
      const baseNomesY = qtd === 1 ? cardsY + 190 : cardsY + 172;
      nomes.slice(0, 3).forEach((n, i) => {
        ctx.fillText(n.toUpperCase(), x + cardW / 2, baseNomesY + i * 28);
      });

      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.roundRect(x + 36, cardsY + 242, cardW - 72, 48, 14);
      ctx.fill();
      ctx.fillStyle = corTexto;
      ctx.font = '900 22px system-ui, sans-serif';
      ctx.fillText(valorTexto, x + cardW / 2, cardsY + 274);
      ctx.restore();
    };

    desenharTrofeu(
      startX,
      'PRÊMIO MANGABEIRA',
      campeoesMangabeira.length > 1 ? 'CAMPEÕES (EMPATE)' : 'CRAQUE DA TEMPORADA',
      campeoesMangabeira.map(c => c.nome),
      `${maxPtsMangabeira} PTS`,
      '#10b981', '#052e20', '#6ee7b7', '👑'
    );

    desenharTrofeu(
      startX + cardW + gap,
      'PRÊMIO BROCADOR',
      campeoesBrocador.length > 1 ? 'ARTILHEIROS (EMPATE)' : 'ARTILHEIRO DA TEMPORADA',
      campeoesBrocador.map(c => c.nome),
      `${maxGolsBrocador} GOLS`,
      '#ef4444', '#2e0b0b', '#fca5a5', '⚽'
    );

    desenharTrofeu(
      startX + (cardW + gap) * 2,
      'PRÊMIO CÉSAR',
      campeoesCesar.length > 1 ? 'MELHORES GOLEIROS' : 'MELHOR GOLEIRO',
      campeoesCesar.map(c => c.nome),
      `${maxPtsCesar} PTS`,
      '#f59e0b', '#2e1f05', '#fcd34d', '🧤'
    );

    const selX = 56;
    const selY = 568;
    const selW = W - 112;
    const selH = 700;

    ctx.save();
    ctx.fillStyle = 'rgba(6, 78, 59, 0.35)';
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(selX, selY, selW, selH, 24);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#5eead4';
    ctx.font = '900 32px system-ui, sans-serif';
    ctx.fillText(`🌟 SELEÇÃO DA TEMPORADA ${temporadaJogos}`, W / 2, selY + 56);
    ctx.fillStyle = '#d1fae5';
    ctx.font = '600 19px system-ui, sans-serif';
    ctx.fillText(
      selecaoLinha.length > 7
        ? 'Goleiro(s) do Troféu César + Top 7 de linha (expandida por empate!)'
        : 'Goleiro do Troféu César + Top 7 jogadores de linha',
      W / 2, selY + 90
    );

    const golW = Math.min(400, (selW - 80) / Math.max(campeoesCesar.length, 1) - 16);
    const totalGolW = campeoesCesar.length * golW + (campeoesCesar.length - 1) * 16;
    let gx = W / 2 - totalGolW / 2;
    campeoesCesar.forEach((gol) => {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(gx, selY + 124, golW, 110, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fcd34d';
      ctx.font = '900 15px system-ui, sans-serif';
      ctx.fillText('🧤 GOLEIRO • PRÊMIO CÉSAR', gx + golW / 2, selY + 154);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px system-ui, sans-serif';
      ctx.fillText(gol.nome.toUpperCase(), gx + golW / 2, selY + 194);
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 18px system-ui, sans-serif';
      ctx.fillText(`${gol.pontos} pts • ${gol.golsSofridos} GS`, gx + golW / 2, selY + 220);
      gx += golW + 16;
    });

    const cols = 4;
    const rows = Math.ceil(selecaoLinha.length / cols);
    const pGap = 18;
    const pW = (selW - 60 - pGap * (cols - 1)) / cols;
    const pH = rows <= 2 ? 156 : 120;
    const gridStartY = selY + 275;

    selecaoLinha.forEach((jog, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const px = selX + 30 + col * (pW + pGap);
      const py = gridStartY + row * (pH + pGap);

      ctx.fillStyle = '#02130e';
      ctx.strokeStyle = '#0f766e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(px, py, pW, pH, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#2dd4bf';
      ctx.font = '900 16px system-ui, sans-serif';
      ctx.fillText(`#${idx + 1} • SELEÇÃO`, px + pW / 2, py + 34);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 25px system-ui, sans-serif';
      ctx.fillText(jog.nome.toUpperCase(), px + pW / 2, py + pH / 2 + 10);

      ctx.fillStyle = '#34d399';
      ctx.font = '800 19px system-ui, sans-serif';
      ctx.fillText(`${jog.pontos} pts`, px + pW / 2, py + pH - 22);
    });
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(167, 243, 208, 0.75)';
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.fillText(`ARENA SINPROVENFS • PAINEL OFICIAL DE PRÊMIOS ${temporadaJogos}`, W / 2, 1308);

    return canvas;
  };

  const handleBaixarPrintCampeoes = () => {
    const canvas = gerarCanvasCampeoes();
    canvas.toBlob((blob) => {
      if (!blob) return alert('Erro ao gerar imagem.');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `campeoes-${temporadaJogos}-arena-sinprovenfs.png`;
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 2000);
    }, 'image/png');
  };

  const handleAbrirPrintCampeoesCelular = () => {
    const canvas = gerarCanvasCampeoes();
    canvas.toBlob((blob) => {
      if (!blob) return alert('Erro ao abrir imagem.');
      const url = URL.createObjectURL(blob);
      const novaAba = window.open(url, '_blank');
      if (!novaAba) window.location.href = url;
    }, 'image/png');
  };

  const historicoDaTemporada = historico.filter(r => r.data.endsWith(`/${temporadaJogos}`));
  const rodadaAtual = historicoDaTemporada.find(r => r.data === dataSelecionada) || historicoDaTemporada[0];

  const listaGolsTimeA = Array.from(new Set([
    ...(goleiroA ? [goleiroA] : []),
    ...jogadoresA,
    ...(substitutosA || []),
    `⚠️ Gol Contra (Time Vermelho)`
  ]));

  const listaGolsTimeB = Array.from(new Set([
    ...(goleiroB ? [goleiroB] : []),
    ...jogadoresB,
    ...(substitutosB || []),
    `⚠️ Gol Contra (Time Branco)`
  ]));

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
        <option value="2026">2026</option>
      </select>
    </div>
  );

  return (
    <div className={`min-h-screen p-2 sm:p-6 font-sans flex flex-col justify-between relative transition-colors duration-500 ${
      temporadaJogos === '2027'
        ? 'bg-[#0c0a09] text-stone-100'
        : 'bg-[#031d15] text-emerald-50'
    }`}>
      <canvas
        ref={fogosCanvasRef}
        className="fixed inset-0 pointer-events-none z-50"
      />

      <div>
        <header className={`mb-6 border-b pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 ${
          temporadaJogos === '2027' ? 'border-amber-500/30' : 'border-emerald-900/80'
        }`}>
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Logo Arena Sinprovenfs" 
              className="h-14 sm:h-16 w-auto object-contain rounded-xl bg-white p-1 shadow-md border border-emerald-700"
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-wide">
                ARENA SINPROVENFS
              </h1>
              <p className={`font-bold text-xs tracking-wider uppercase ${
                temporadaJogos === '2027' ? 'text-amber-400' : 'text-emerald-400'
              }`}>Painel Oficial de Prêmios {temporadaJogos}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-emerald-950/90 p-1 rounded-xl border border-emerald-800 text-xs sm:text-sm">
            <button 
              onClick={() => setAba('geral')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'geral' ? 'bg-emerald-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              Visão Geral
            </button>
            <button 
              onClick={() => setAba('jogos')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'jogos' ? 'bg-teal-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              ⚽ Jogos da Rodada
            </button>
            <button 
              onClick={() => setAba('mangabeira')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'mangabeira' ? 'bg-emerald-600 text-white shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              Craque (Mangabeira)
            </button>
            <button 
              onClick={() => setAba('brocador')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'brocador' ? 'bg-red-600 text-white shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              Artilharia (Brocador)
            </button>
            <button 
              onClick={() => setAba('cesar')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'cesar' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              Goleiros (César)
            </button>
            <button 
              onClick={() => setAba('estatisticas')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'estatisticas' ? 'bg-cyan-500 text-slate-950 shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              📊 Estatísticas
            </button>
            <button 
              onClick={() => setAba('historico')}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'historico' ? 'bg-purple-600 text-white shadow-md font-bold' : 'text-emerald-200/70 hover:text-white'}`}
            >
              Histórico
            </button>
            <button 
              onClick={() => { resetForm(); setAba('cadastrar'); }}
              className={`px-3 py-1.5 rounded-lg transition-all ${aba === 'cadastrar' ? 'bg-amber-400 text-slate-950 shadow-md font-black' : 'bg-emerald-900/80 text-amber-300 hover:text-white border border-amber-500/40'}`}
            >
              ➕ Cadastrar
            </button>
          </div>
        </header>

        {aba === 'geral' && (
          <>
            {(temporadaJogos !== '2027' || temporada2027Finalizada) && (
              <div className="flex justify-center items-center mb-6">
                <button
                  type="button"
                  onClick={() => {
                    dispararFogosEChuvaPrata();
                    setAba('campeoes');
                  }}
                  className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black px-7 py-3 rounded-2xl shadow-xl shadow-amber-500/20 border-2 border-white/60 text-sm sm:text-base tracking-wide transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  👑 CAMPEÕES {temporadaJogos} 🎆
                </button>
              </div>
            )}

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
            <div className="flex flex-col items-center text-center gap-3 mb-6 border-b border-emerald-900/60 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-teal-300 mb-1 flex items-center justify-center gap-2">
                  ⚽ Súmula e Resultados das Partidas
                </h2>
                <p className="text-emerald-200/60 text-xs sm:text-sm">
                  {temporadaJogos === '2026' ? 'Temporada 2026' : 'Temporada 2027'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {historicoDaTemporada.length > 0 && (
                  <div className="flex items-center gap-1.5 bg-[#02130e] p-1.5 rounded-xl border border-emerald-800">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase">📅 Data:</span>
                    <select 
                      value={rodadaAtual?.data || ''} 
                      onChange={(e) => setDataSelecionada(e.target.value)}
                      className="bg-emerald-950 text-white font-bold text-xs px-2 py-1 rounded-lg border border-emerald-700 focus:outline-none"
                    >
                      {historicoDaTemporada.map(r => (
                        <option key={r.data} value={r.data}>
                          {r.data} ({r.jogos.length} {r.jogos.length > 1 ? 'partidas' : 'partida'})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            {historicoDaTemporada.length === 0 ? (
              <div className="text-center py-8 bg-[#02130e]/80 rounded-xl border border-emerald-900/60">
                <p className="text-base font-bold text-emerald-300">
                  Nenhuma rodada cadastrada em {temporadaJogos} ainda!
                </p>
                <p className="text-xs text-emerald-200/60 mt-1">
                  {temporadaJogos === '2027'
                    ? 'A temporada 2027 está aberta! Acesse "➕ Cadastrar" para lançar a primeira partida.'
                    : 'Nenhum registro encontrado para 2026.'}
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {rodadaAtual?.jogos.map((j) => {
                  const nomeGolA = j.goleiroA === "Convidado" ? "Gol. Convidado" : j.goleiroA;
                  const nomeGolB = j.goleiroB === "Convidado" ? "Gol. Convidado" : j.goleiroB;

                  const listaEscalacaoA = [
                    { nome: nomeGolA, tipo: 'goleiro' },
                    ...j.jogadoresA.map(n => ({ nome: n, tipo: 'titular' })),
                    ...(j.substitutosA || []).map(n => ({ nome: n, tipo: 'substituto' }))
                  ];

                  const listaEscalacaoB = [
                    { nome: nomeGolB, tipo: 'goleiro' },
                    ...j.jogadoresB.map(n => ({ nome: n, tipo: 'titular' })),
                    ...(j.substitutosB || []).map(n => ({ nome: n, tipo: 'substituto' }))
                  ];

                  const maxLinhas = Math.max(listaEscalacaoA.length, listaEscalacaoB.length, 1);

                  const getGols = (jogadorObj) => {
                    if (!jogadorObj || !j.golsMarcados) return 0;
                    if (jogadorObj.tipo === 'goleiro' && jogadorObj.nome === 'Gol. Convidado') {
                      const itemGol = j.golsMarcados.find(g => g.jogador === 'Gol. Convidado');
                      return itemGol ? itemGol.quantidade : 0;
                    }
                    const item = j.golsMarcados.find(g => g.jogador === jogadorObj.nome);
                    return item ? item.quantidade : 0;
                  };

                  return (
                    <div key={j.id} className="w-full max-w-lg mx-auto my-3 font-sans">
                      <div className="flex justify-between items-center mb-1.5 px-1">
                        <span className="text-[11px] font-black uppercase text-emerald-400 tracking-wider">
                          {j.partida} • {rodadaAtual.data}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button 
                            onClick={() => handleEditarJogo(rodadaAtual.data, j)}
                            className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full text-[10px] font-bold hover:bg-amber-500 hover:text-slate-950 transition-all"
                          >
                            ✏️ Editar
                          </button>
                          <button 
                            onClick={() => handleDeletarJogo(j.id)}
                            className="bg-red-500/20 text-red-300 border border-red-500/40 px-2 py-0.5 rounded-full text-[10px] font-bold hover:bg-red-600 hover:text-white transition-all"
                          >
                            🗑️ Excluir
                          </button>
                        </div>
                      </div>

                      <div className="rounded-xl overflow-hidden shadow-2xl border border-emerald-800 bg-[#02130e]">
                        <div className="relative bg-emerald-950 border-b-2 border-emerald-700 flex items-center justify-between px-2 sm:px-4 py-1.5">
                          <div className="flex items-center gap-1.5 w-5/12">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-red-600 flex-shrink-0 flex items-center justify-center font-black text-white text-[10px] border border-white shadow">
                              VER
                            </div>
                            <span className="font-black text-red-500 text-xs sm:text-sm tracking-wide uppercase truncate">
                              VERMELHO
                            </span>
                          </div>

                          <div className="flex items-center justify-center gap-1.5 z-10 w-2/12">
                            <span className="font-black text-lg sm:text-2xl text-white bg-[#010a07] px-2 py-0.5 rounded border border-emerald-800 shadow-inner">
                              {j.golsA}
                            </span>
                            <span className="font-extrabold text-xs text-amber-400 uppercase">
                              X
                            </span>
                            <span className="font-black text-lg sm:text-2xl text-white bg-[#010a07] px-2 py-0.5 rounded border border-emerald-800 shadow-inner">
                              {j.golsB}
                            </span>
                          </div>

                          <div className="flex items-center justify-end gap-1.5 w-5/12 text-right">
                            <span className="font-black text-white text-xs sm:text-sm tracking-wide uppercase truncate">
                              BRANCO
                            </span>
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center font-black text-slate-900 text-[10px] border border-slate-400 shadow">
                              BRA
                            </div>
                          </div>
                        </div>

                        <div className="divide-y divide-emerald-900/50 bg-[#02130e]">
                          {Array.from({ length: maxLinhas }).map((_, idx) => {
                            const pA = listaEscalacaoA[idx];
                            const pB = listaEscalacaoB[idx];
                            const isEven = idx % 2 === 0;

                            const colsA = getGols(pA);
                            const colsB = getGols(pB);

                            return (
                              <div 
                                key={idx} 
                                className={`flex justify-between items-center px-2.5 sm:px-4 py-1 text-[11px] sm:text-xs transition-colors ${
                                  isEven ? 'bg-[#02130e]' : 'bg-[#042118]'
                                }`}
                              >
                                <div className="flex items-center gap-1 w-1/2 pr-1 min-w-0">
                                  {pA ? (
                                    <>
                                      <span className={`font-extrabold uppercase tracking-wide truncate ${
                                        pA.tipo === 'goleiro' ? 'text-amber-300' : pA.tipo === 'substituto' ? 'text-emerald-300/70' : 'text-emerald-100'
                                      }`}>
                                        {pA.tipo === 'goleiro' && '🧤 '}
                                        {pA.nome}
                                        {pA.tipo === 'substituto' && ' (Sub)'}
                                      </span>
                                      {colsA > 0 && (
                                        <span className="bg-red-600 text-white font-black text-[9px] px-1 py-0.2 rounded-full shadow flex-shrink-0">
                                          ⚽ {colsA}
                                        </span>
                                      )}
                                    </>
                                  ) : (
                                    <span className="text-transparent">-</span>
                                  )}
                                </div>

                                <div className="flex items-center justify-end gap-1 w-1/2 pl-1 text-right min-w-0">
                                  {pB ? (
                                    <>
                                      {colsB > 0 && (
                                        <span className="bg-slate-100 text-slate-950 font-black text-[9px] px-1 py-0.2 rounded-full shadow flex-shrink-0">
                                          ⚽ {colsB}
                                        </span>
                                      )}
                                      <span className={`font-extrabold uppercase tracking-wide truncate ${
                                        pB.tipo === 'goleiro' ? 'text-amber-300' : pB.tipo === 'substituto' ? 'text-emerald-300/70' : 'text-emerald-100'
                                      }`}>
                                        {pB.tipo === 'substituto' && '(Sub) '}
                                        {pB.nome}
                                        {pB.tipo === 'goleiro' && ' 🧤'}
                                      </span>
                                    </>
                                  ) : (
                                    <span className="text-transparent">-</span>
                                  )}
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
            <div className="flex flex-col items-center text-center gap-2 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-emerald-300 mb-1 flex items-center justify-center gap-2">
                  Prêmio Mangabeira - Craque do Ano
                </h2>
                <p className="text-emerald-200/60 text-xs sm:text-sm">
                  {temporadaJogos === '2026' ? 'Temporada 2026' : 'Temporada 2027'}
                </p>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-emerald-800 text-[11px] font-black uppercase text-emerald-400 bg-[#02130e]">
                    <th className="p-2.5">Posição</th>
                    <th className="p-2.5">Atleta</th>
                    <th className="p-2.5 text-right">Pontos Totais</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/50 text-xs sm:text-sm">
                  {rankingMangabeira.map(item => (
                    <tr key={item.nome} className="hover:bg-emerald-900/30 transition-colors">
                      <td className="p-2.5 font-bold">{item.pos <= 7 ? `⭐ #${item.pos} G7` : `#${item.pos}`}</td>
                      <td className="p-2.5 font-extrabold text-white">{item.nome}</td>
                      <td className="p-2.5 text-right font-black text-emerald-400">{item.pontos} pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aba === 'brocador' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col items-center text-center gap-2 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-red-400 mb-1 flex items-center justify-center gap-2">
                  Prêmio Brocador - Artilharia
                </h2>
                <p className="text-emerald-200/60 text-xs sm:text-sm">
                  {temporadaJogos === '2026' ? 'Temporada 2026' : 'Temporada 2027'}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-emerald-800 text-[11px] font-black uppercase text-red-400 bg-[#02130e]">
                    <th className="p-2.5">Posição</th>
                    <th className="p-2.5">Atleta</th>
                    <th className="p-2.5 text-right">Gols Marcados</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/50 text-xs sm:text-sm">
                  {rankingBrocador.map(item => (
                    <tr key={item.nome} className="hover:bg-emerald-900/30 transition-colors">
                      <td className="p-2.5 font-bold">{item.pos === 1 ? '🏆 #1º Lugar' : `#${item.pos}`}</td>
                      <td className="p-2.5 font-extrabold text-white">{item.nome}</td>
                      <td className="p-2.5 text-right font-black text-red-400">{item.gols} gols</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aba === 'cesar' && (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col items-center text-center gap-2 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-amber-400 mb-1 flex items-center justify-center gap-2">
                  Prêmio César - Desempenho de Goleiros
                </h2>
                <p className="text-emerald-200/60 text-xs sm:text-sm">
                  {temporadaJogos === '2026' ? 'Temporada 2026' : 'Temporada 2027'}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-emerald-800 text-[11px] font-black uppercase text-amber-400 bg-[#02130e]">
                    <th className="p-2.5">Posição</th>
                    <th className="p-2.5">Goleiro</th>
                    <th className="p-2.5 text-center">Gols Sofridos</th>
                    <th className="p-2.5 text-right">Pontos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/50 text-xs sm:text-sm">
                  {rankingCesar.map(item => (
                    <tr key={item.nome} className="hover:bg-emerald-900/30 transition-colors">
                      <td className="p-2.5 font-bold">{item.pos === 1 ? '🏆 #1º Lugar' : `#${item.pos}`}</td>
                      <td className="p-2.5 font-extrabold text-white">{item.nome}</td>
                      <td className="p-2.5 text-center text-red-300 font-bold">{item.golsSofridos}</td>
                      <td className="p-2.5 text-right font-black text-amber-400">{item.pontos} pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aba === 'campeoes' && (() => {
          const maxPtsMangabeira = rankingMangabeira[0]?.pontos ?? 0;
          const campeoesMangabeira = rankingMangabeira.filter(p => p.pontos === maxPtsMangabeira);

          const maxGolsBrocador = rankingBrocador[0]?.gols ?? 0;
          const campeoesBrocador = rankingBrocador.filter(p => p.gols === maxGolsBrocador);

          const maxPtsCesar = rankingCesar[0]?.pontos ?? 0;
          const campeoesCesar = rankingCesar.filter(p => p.pontos === maxPtsCesar);

          const corte7Pontos = rankingMangabeira[6]?.pontos ?? 0;
          const selecaoLinha = rankingMangabeira.filter(p => p.pontos >= corte7Pontos);
          const teveEmpateNoCorte = selecaoLinha.length > 7;

          return (
            <div className="bg-[#02130e] p-5 sm:p-8 rounded-2xl border-2 border-amber-500/40 shadow-2xl space-y-8">
              <div className="text-center space-y-2 border-b border-emerald-900/80 pb-5">
                <span className="inline-block bg-amber-400/20 text-amber-300 border border-amber-400/50 text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  🏆 Encerramento da Temporada {temporadaJogos}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-wide">
                  GALERIA DOS <span className="text-amber-400">CAMPEÕES</span>
                </h2>
                <p className="text-emerald-200/70 text-xs sm:text-sm">
                  Os grandes vencedores individuais e a Seleção Oficial da Arena Sinprovenfs
                </p>

                <div className="flex flex-wrap justify-center gap-2 pt-3">
                  <button
                    type="button"
                    onClick={handleBaixarPrintCampeoes}
                    className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black px-4 py-2 rounded-xl shadow-lg text-xs sm:text-sm transition-all"
                  >
                    ⬇️ Baixar Imagem (Instagram / WhatsApp)
                  </button>
                  <button
                    type="button"
                    onClick={handleAbrirPrintCampeoesCelular}
                    className="bg-emerald-800 hover:bg-emerald-700 text-emerald-100 border border-emerald-500/50 font-bold px-4 py-2 rounded-xl shadow text-xs sm:text-sm transition-all"
                  >
                    📱 Abrir em Tela Cheia (Celular)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-gradient-to-b from-emerald-900/60 to-[#031d15] p-5 rounded-2xl border-2 border-emerald-500/60 text-center shadow-xl flex flex-col justify-between">
                  <div>
                    <span className="text-4xl block mb-2">👑</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-full">
                      Prêmio Mangabeira
                    </span>
                    <p className="text-emerald-200/60 text-[11px] mt-2 uppercase font-bold">
                      {campeoesMangabeira.length > 1 ? 'Campeões (Empate)' : 'Craque da Temporada'}
                    </p>
                  </div>
                  <div className="my-4 space-y-1">
                    {campeoesMangabeira.map(c => (
                      <p key={c.nome} className="text-2xl font-black text-white">{c.nome}</p>
                    ))}
                  </div>
                  <div className="bg-emerald-950/90 py-2 rounded-xl border border-emerald-700/50">
                    <span className="text-emerald-400 font-black text-lg">{maxPtsMangabeira} pts</span>
                  </div>
                </div>

                <div className="bg-gradient-to-b from-red-950/70 to-[#031d15] p-5 rounded-2xl border-2 border-red-500/60 text-center shadow-xl flex flex-col justify-between">
                  <div>
                    <span className="text-4xl block mb-2">⚽</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-red-300 bg-red-500/20 px-2.5 py-1 rounded-full">
                      Prêmio Brocador
                    </span>
                    <p className="text-emerald-200/60 text-[11px] mt-2 uppercase font-bold">
                      {campeoesBrocador.length > 1 ? 'Artilheiros (Empate)' : 'Artilheiro da Temporada'}
                    </p>
                  </div>
                  <div className="my-4 space-y-1">
                    {campeoesBrocador.map(c => (
                      <p key={c.nome} className="text-2xl font-black text-white">{c.nome}</p>
                    ))}
                  </div>
                  <div className="bg-red-950/70 py-2 rounded-xl border border-red-800/60">
                    <span className="text-red-400 font-black text-lg">{maxGolsBrocador} gols</span>
                  </div>
                </div>

                <div className="bg-gradient-to-b from-amber-950/70 to-[#031d15] p-5 rounded-2xl border-2 border-amber-500/60 text-center shadow-xl flex flex-col justify-between">
                  <div>
                    <span className="text-4xl block mb-2">🧤</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-full">
                      Prêmio César
                    </span>
                    <p className="text-emerald-200/60 text-[11px] mt-2 uppercase font-bold">
                      {campeoesCesar.length > 1 ? 'Melhores Goleiros (Empate)' : 'Melhor Goleiro'}
                    </p>
                  </div>
                  <div className="my-4 space-y-1">
                    {campeoesCesar.map(c => (
                      <p key={c.nome} className="text-2xl font-black text-white">
                        {c.nome} <span className="text-xs font-normal text-amber-200/70">({c.golsSofridos} GS)</span>
                      </p>
                    ))}
                  </div>
                  <div className="bg-amber-950/70 py-2 rounded-xl border border-amber-800/60">
                    <span className="text-amber-400 font-black text-lg">{maxPtsCesar} pts</span>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-950/50 p-5 sm:p-6 rounded-2xl border-2 border-teal-500/40 space-y-5">
                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-black text-teal-300 tracking-wide">
                    🌟 SELEÇÃO DA TEMPORADA {temporadaJogos}
                  </h3>
                  <p className="text-emerald-200/70 text-xs mt-1">
                    Goleiro(s) campeão(ões) do Troféu César + Top 7 jogadores de linha
                    {teveEmpateNoCorte && (
                      <span className="text-amber-300 font-bold"> (expandida por empate na linha de corte!)</span>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {campeoesCesar.map(gol => (
                    <div
                      key={gol.nome}
                      className="bg-amber-500/20 border-2 border-amber-400/70 rounded-xl px-5 py-3 text-center min-w-[160px] shadow-lg"
                    >
                      <span className="text-[10px] font-black uppercase text-amber-300 block">
                        🧤 Goleiro (Prêmio César)
                      </span>
                      <p className="text-lg font-black text-white mt-0.5">{gol.nome}</p>
                      <p className="text-xs font-bold text-amber-200/80">{gol.pontos} pts • {gol.golsSofridos} GS</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
                  {selecaoLinha.map((jog, index) => (
                    <div
                      key={jog.nome}
                      className="bg-[#02130e] border border-emerald-700/80 rounded-xl p-3 text-center shadow hover:border-teal-400 transition-colors"
                    >
                      <span className="text-[10px] font-black text-teal-400 uppercase block">
                        #{index + 1} • Seleção
                      </span>
                      <p className="text-base font-black text-white mt-0.5 truncate">{jog.nome}</p>
                      <p className="text-xs font-bold text-emerald-400">{jog.pontos} pts</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {aba === 'historico' && (
          <div className="bg-emerald-950/60 p-4 sm:p-6 rounded-2xl border border-emerald-900/80">
            <div className="flex flex-col items-center text-center gap-3 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-purple-300 mb-1 flex items-center justify-center gap-2">
                  🏆 Galeria de Campeões (Histórico)
                </h2>
                <p className="text-emerald-200/60 text-xs sm:text-sm">Registro histórico dos premiados, seleções e equipes campeãs desde 2021</p>
              </div>
              {autenticado && (
                <button
                  type="button"
                  onClick={() => { limparFormHistorico(); setSubAbaAdmin('historico'); setAba('cadastrar'); }}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-3 py-1.5 rounded-xl"
                >
                  ➕ Adicionar / Editar Histórico
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {historicoCampeoes.map((item) => (
                <div key={item.ano} className="bg-[#02130e] p-4 rounded-xl border border-purple-900/50 shadow-lg space-y-3">
                  <div className="flex justify-between items-center border-b border-purple-800/40 pb-2">
                    <span className="text-lg font-black text-purple-400 tracking-wider">Edição {item.ano}</span>
                    <div className="flex items-center gap-2">
                      {autenticado && (
                        <button
                          type="button"
                          onClick={() => preencherFormHistorico(item)}
                          className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded hover:bg-amber-500 hover:text-slate-950 transition-all"
                        >
                          ✏️ Editar
                        </button>
                      )}
                      <span className="text-[10px] font-bold uppercase bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">Histórico</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between items-center bg-emerald-950/50 p-2 rounded-lg">
                      <span className="text-emerald-300 font-bold">⭐ Prêmio Mangabeira:</span>
                      <span className="font-extrabold text-white">{item.mangabeira}</span>
                    </div>

                    <div className="flex justify-between items-center bg-emerald-950/50 p-2 rounded-lg">
                      <span className="text-red-400 font-bold">⚽ Prêmio Brocador:</span>
                      <span className="font-extrabold text-white">{item.brocador}</span>
                    </div>

                    <div className="flex justify-between items-center bg-emerald-950/50 p-2 rounded-lg">
                      <span className="text-amber-400 font-bold">🧤 Prêmio César:</span>
                      <span className="font-extrabold text-white">{item.cesar}</span>
                    </div>

                    <div className="bg-purple-950/40 p-2.5 rounded-lg border border-purple-700/30 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-purple-300 font-black">🏆 Time Campeão:</span>
                        <span className="font-black text-amber-300 text-sm">{item.timeCampeaoNome}</span>
                      </div>
                      <p className="text-[11px] text-emerald-200/80 leading-relaxed pt-1 border-t border-purple-800/30">
                        <span className="font-bold text-emerald-400">Elenco:</span> {item.timeCampeaoElenco}
                      </p>
                    </div>

                    <div className="bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-800/50 space-y-1">
                      <span className="text-teal-300 font-black block text-xs">🌟 Seleção do Ano:</span>
                      <p className="text-[11px] text-emerald-100/90 leading-relaxed">
                        {item.selecao}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {aba === 'estatisticas' && (
          <div className="bg-emerald-950/60 p-4 sm:p-6 rounded-2xl border border-emerald-900/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-900/60 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-cyan-300 flex items-center gap-2">
                  📊 Central de Estatísticas • {temporadaJogos}
                </h2>
                <p className="text-emerald-200/60 text-xs sm:text-sm">
                  Dados calculados automaticamente a partir das súmulas registradas na temporada {temporadaJogos}
                </p>
              </div>
              <SeletorTemporadaPremios />
            </div>

            {estatisticas.totalPartidas === 0 ? (
              <div className="text-center py-10 bg-[#02130e]/80 rounded-xl border border-emerald-900/60">
                <p className="text-base font-bold text-cyan-300">
                  Nenhuma partida cadastrada em {temporadaJogos} para gerar estatísticas.
                </p>
                <p className="text-xs text-emerald-200/60 mt-1">
                  Troque o ano no seletor acima ou lance a primeira súmula na aba ➕ Cadastrar.
                </p>
              </div>
            ) : (
              <>
                {/* Cards de Resumo Geral */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-[#02130e] p-4 rounded-xl border border-cyan-500/30 shadow">
                    <span className="text-[10px] font-bold uppercase text-cyan-400">⚽ Média de Gols / Partida</span>
                    <p className="text-3xl font-black text-white mt-1">{estatisticas.mediaGolsPorPartida}</p>
                    <p className="text-[11px] text-emerald-200/60 mt-0.5">
                      {estatisticas.totalGolsGeral} gols em {estatisticas.totalPartidas} jogos
                    </p>
                  </div>

                  <div
                    onClick={() => {
                      if (estatisticas.maiorGoleada?.data) {
                        setDataSelecionada(estatisticas.maiorGoleada.data);
                        setAba('jogos');
                      }
                    }}
                    className={`bg-[#02130e] p-4 rounded-xl border border-amber-500/30 shadow transition-all ${
                      estatisticas.maiorGoleada?.data ? 'cursor-pointer hover:border-amber-400 hover:bg-amber-950/20' : ''
                    }`}
                    title={estatisticas.maiorGoleada?.data ? 'Clique para abrir esta rodada em Jogos da Rodada' : ''}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-amber-400">🔥 Maior Goleada</span>
                      {estatisticas.maiorGoleada?.data && (
                        <span className="text-[9px] font-bold text-amber-300/80 bg-amber-500/10 px-1.5 py-0.5 rounded">Ver rodada →</span>
                      )}
                    </div>
                    <p className="text-2xl font-black text-white mt-1">{estatisticas.maiorGoleada?.placar || '-'}</p>
                    <p className="text-[11px] text-emerald-200/60 mt-0.5">
                      {estatisticas.maiorGoleada ? `${estatisticas.maiorGoleada.vencedor} • ${estatisticas.maiorGoleada.data}` : '-'}
                    </p>
                  </div>

                  <div
                    onClick={() => {
                      if (estatisticas.partidaMaisGols?.data) {
                        setDataSelecionada(estatisticas.partidaMaisGols.data);
                        setAba('jogos');
                      }
                    }}
                    className={`bg-[#02130e] p-4 rounded-xl border border-red-500/30 shadow transition-all ${
                      estatisticas.partidaMaisGols?.data ? 'cursor-pointer hover:border-red-400 hover:bg-red-950/20' : ''
                    }`}
                    title={estatisticas.partidaMaisGols?.data ? 'Clique para abrir esta rodada em Jogos da Rodada' : ''}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-red-400">💥 Partida com Mais Gols</span>
                      {estatisticas.partidaMaisGols?.data && (
                        <span className="text-[9px] font-bold text-red-300/80 bg-red-500/10 px-1.5 py-0.5 rounded">Ver rodada →</span>
                      )}
                    </div>
                    <p className="text-2xl font-black text-white mt-1">{estatisticas.partidaMaisGols?.placar || '-'}</p>
                    <p className="text-[11px] text-emerald-200/60 mt-0.5">
                      {estatisticas.partidaMaisGols ? `${estatisticas.partidaMaisGols.total} gols • ${estatisticas.partidaMaisGols.data}` : '-'}
                    </p>
                  </div>

                  <div className="bg-[#02130e] p-4 rounded-xl border border-emerald-500/30 shadow">
                    <span className="text-[10px] font-bold uppercase text-emerald-400">🏃 Destaques Individuais</span>
                    <p className="text-sm font-black text-white mt-1.5 truncate">
                      Fominha: <span className="text-emerald-300">{estatisticas.maisFominha?.nome || '-'}</span> ({estatisticas.maisFominha?.jogos || 0}J)
                    </p>
                    <p className="text-sm font-black text-white mt-0.5 truncate">
                      Vitórias: <span className="text-amber-300">{estatisticas.maisVitorias?.nome || '-'}</span> ({estatisticas.maisVitorias?.vitorias || 0}V)
                    </p>
                    <p className="text-sm font-black text-white mt-0.5 truncate">
                      Seq. Derrotas: <span className="text-red-400">{estatisticas.topDerrotasSeguidas[0]?.nome || '-'}</span> ({estatisticas.topDerrotasSeguidas[0]?.maiorSeqDerrotas || 0}D)
                    </p>
                  </div>
                </div>

                {/* Tabela 1: Aproveitamento Real, Presença, V/E/D e Média de Gols */}
                <div className="bg-[#02130e] p-4 rounded-2xl border border-emerald-900/70">
                  <h3 className="text-base font-black text-white mb-1">
                    📈 Aproveitamento Real, Presença (J / V / E / D) e Média de Gols
                  </h3>
                  <p className="text-emerald-200/60 text-xs mb-3">
                    Aproveitamento (%) = pontos ganhos ÷ pontos disputados. Média = gols ÷ jogos.
                  </p>
                  <div className="overflow-x-auto max-h-96 overflow-y-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="sticky top-0 bg-emerald-950 text-[10px] font-black uppercase text-cyan-300 border-b border-emerald-800">
                        <tr>
                          <th className="p-2">Atleta</th>
                          <th className="p-2 text-center">J</th>
                          <th className="p-2 text-center">V</th>
                          <th className="p-2 text-center">E</th>
                          <th className="p-2 text-center">D</th>
                          <th className="p-2 text-center">Aprov.</th>
                          <th className="p-2 text-center">Gols</th>
                          <th className="p-2 text-right">Média/J</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-emerald-900/40 text-xs">
                        {estatisticas.melhorAproveitamento.map(p => (
                          <tr key={p.nome} className="hover:bg-emerald-900/20">
                            <td className="p-2 font-extrabold text-white">{p.nome}</td>
                            <td className="p-2 text-center font-bold text-emerald-200">{p.jogos}</td>
                            <td className="p-2 text-center font-bold text-emerald-400">{p.vitorias}</td>
                            <td className="p-2 text-center text-amber-300">{p.empates}</td>
                            <td className="p-2 text-center text-red-400">{p.derrotas}</td>
                            <td className="p-2 text-center font-black text-cyan-300">{p.aproveitamento}%</td>
                            <td className="p-2 text-center text-white">{p.gols}</td>
                            <td className="p-2 text-right font-bold text-amber-300">{p.mediaGols.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Grade: Sequência/Invencibilidade, Sequência de Derrotas e Recorde de Hat-Tricks/Dobradinhas */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="bg-[#02130e] p-4 rounded-2xl border border-emerald-900/70">
                    <h3 className="text-base font-black text-emerald-300 mb-1">
                      🛡️ Recorde de Invencibilidade
                    </h3>
                    <p className="text-emerald-200/60 text-xs mb-3">
                      Maior sequência sem perder e vitórias seguidas no período
                    </p>
                    <div className="overflow-x-auto max-h-72 overflow-y-auto">
                      <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-emerald-950 text-[10px] font-black uppercase text-emerald-300 border-b border-emerald-800">
                          <tr>
                            <th className="p-2">Atleta</th>
                            <th className="p-2 text-center">Invenc.</th>
                            <th className="p-2 text-center">Vit. Seg.</th>
                            <th className="p-2 text-right">Atual</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-emerald-900/40 text-xs">
                          {estatisticas.topInvencibilidade.slice(0, 15).map(p => (
                            <tr key={p.nome} className="hover:bg-emerald-900/20">
                              <td className="p-2 font-extrabold text-white">{p.nome}</td>
                              <td className="p-2 text-center font-black text-emerald-400">{p.maiorSeqInvencibilidade} {p.maiorSeqInvencibilidade === 1 ? 'jogo' : 'jogos'}</td>
                              <td className="p-2 text-center font-bold text-amber-300">{p.maiorSeqVitorias}V</td>
                              <td className="p-2 text-right font-bold">
                                {p.invencibilidadeAtual > 0 ? (
                                  <span className="text-emerald-300">{p.invencibilidadeAtual} seg.</span>
                                ) : (
                                  <span className="text-red-400/80 text-[10px]">Zerou</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-[#02130e] p-4 rounded-2xl border border-red-900/50">
                    <h3 className="text-base font-black text-red-400 mb-1">
                      📉 Recorde de Derrotas Seguidas
                    </h3>
                    <p className="text-emerald-200/60 text-xs mb-3">
                      Maior sequência registrada no período (mesmo se já tiver zerado)
                    </p>
                    {estatisticas.topDerrotasSeguidas.length === 0 ? (
                      <p className="text-xs text-emerald-200/60 py-6 text-center">
                        Nenhum atleta registrou derrotas neste período.
                      </p>
                    ) : (
                      <div className="overflow-x-auto max-h-72 overflow-y-auto">
                        <table className="w-full text-left border-collapse">
                          <thead className="sticky top-0 bg-emerald-950 text-[10px] font-black uppercase text-red-300 border-b border-emerald-800">
                            <tr>
                              <th className="p-2">Atleta</th>
                              <th className="p-2 text-center">Recorde</th>
                              <th className="p-2 text-right">Atual</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-emerald-900/40 text-xs">
                            {estatisticas.topDerrotasSeguidas.map(p => (
                              <tr key={p.nome} className="hover:bg-red-950/20">
                                <td className="p-2 font-extrabold text-white">{p.nome}</td>
                                <td className="p-2 text-center font-black text-red-400">{p.maiorSeqDerrotas} {p.maiorSeqDerrotas === 1 ? 'derrota' : 'derrotas'}</td>
                                <td className="p-2 text-right font-bold">
                                  {p.derrotasSeguidasAtual > 0 ? (
                                    <span className="text-red-300">{p.derrotasSeguidasAtual} seg.</span>
                                  ) : (
                                    <span className="text-emerald-400/80 text-[10px]">Zerou</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  <div className="bg-[#02130e] p-4 rounded-2xl border border-emerald-900/70">
                    <h3 className="text-base font-black text-red-400 mb-1">
                      🎩 Hat-Tricks (3+) e Dobradinhas (2 gols)
                    </h3>
                    <p className="text-emerald-200/60 text-xs mb-3">
                      Quantas vezes o jogador marcou 2 ou 3+ gols em uma mesma partida
                    </p>
                    {estatisticas.topHatTricks.length === 0 ? (
                      <p className="text-xs text-emerald-200/60 py-6 text-center">
                        Ainda não há dobradinhas ou hat-tricks registrados nesta temporada.
                      </p>
                    ) : (
                      <div className="overflow-x-auto max-h-72 overflow-y-auto">
                        <table className="w-full text-left border-collapse">
                          <thead className="sticky top-0 bg-emerald-950 text-[10px] font-black uppercase text-red-300 border-b border-emerald-800">
                            <tr>
                              <th className="p-2">Atleta</th>
                              <th className="p-2 text-center">Hat-Tricks (3+)</th>
                              <th className="p-2 text-right">Dobradinhas (2)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-emerald-900/40 text-xs">
                            {estatisticas.topHatTricks.map(p => (
                              <tr key={p.nome} className="hover:bg-emerald-900/20">
                                <td className="p-2 font-extrabold text-white">{p.nome}</td>
                                <td className="p-2 text-center font-black text-red-400">{p.hatTricks}</td>
                                <td className="p-2 text-right font-bold text-amber-300">{p.dobradinhas}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>

                {/* Top Duplas */}
                <div className="bg-[#02130e] p-4 rounded-2xl border border-emerald-900/70">
                  <h3 className="text-base font-black text-amber-300 mb-1">
                    🤝 Top Duplas (Jogando no Mesmo Time)
                  </h3>
                  <p className="text-emerald-200/60 text-xs mb-3">
                    As duplas com mais vitórias e melhor aproveitamento quando escaladas juntas
                  </p>
                  <div className="overflow-x-auto max-h-80 overflow-y-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="sticky top-0 bg-emerald-950 text-[10px] font-black uppercase text-amber-300 border-b border-emerald-800">
                        <tr>
                          <th className="p-2">Dupla</th>
                          <th className="p-2 text-center">Jogos</th>
                          <th className="p-2 text-center">V / E / D</th>
                          <th className="p-2 text-right">Aproveitamento</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-emerald-900/40 text-xs">
                        {estatisticas.topDuplas.slice(0, 20).map(d => (
                          <tr key={d.dupla} className="hover:bg-emerald-900/20">
                            <td className="p-2 font-extrabold text-white">{d.dupla}</td>
                            <td className="p-2 text-center text-emerald-200 font-bold">{d.jogos}</td>
                            <td className="p-2 text-center text-emerald-300 font-bold">
                              {d.vitorias}V / {d.empates}E / {d.derrotas}D
                            </td>
                            <td className="p-2 text-right font-black text-amber-300">{d.aproveitamento}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {aba === 'cadastrar' && (
          <div className="bg-emerald-950/60 p-4 sm:p-6 rounded-2xl border border-emerald-900/80 max-w-6xl mx-auto">
            {!autenticado ? (
              <form onSubmit={handleLogin} className="bg-[#02130e] p-6 rounded-2xl border border-amber-500/30 text-center space-y-4 max-w-md mx-auto">
                <h3 className="text-lg font-black text-amber-300">🔐 Área Restrita do Administrador</h3>
                <p className="text-emerald-200/70 text-xs">Digite a senha para cadastrar partidas, gerenciar o Histórico, patrocinadores ou gerar artes oficiais.</p>
                <input 
                  type="password" 
                  value={senhaInput} 
                  onChange={(e) => setSenhaInput(e.target.value)} 
                  placeholder="Senha de acesso..." 
                  className="bg-emerald-950 border border-emerald-700 text-white p-2 rounded-lg text-center w-full max-w-xs block mx-auto text-sm focus:outline-none"
                />
                <button type="submit" className="bg-amber-400 text-slate-950 font-black px-5 py-2 rounded-lg shadow-lg hover:bg-amber-300 transition-all text-sm">
                  Entrar no Painel
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#02130e] p-2 rounded-xl border border-emerald-800">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSubAbaAdmin('sumula')}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-black transition-all ${
                        subAbaAdmin === 'sumula'
                          ? 'bg-amber-400 text-slate-950 shadow'
                          : 'text-emerald-200/70 hover:text-white bg-emerald-950/60'
                      }`}
                    >
                      📋 Cadastrar / Editar Súmula
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubAbaAdmin('historico')}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-black transition-all ${
                        subAbaAdmin === 'historico'
                          ? 'bg-purple-600 text-white shadow'
                          : 'text-purple-300/80 hover:text-white bg-emerald-950/60 border border-purple-500/30'
                      }`}
                    >
                      🏆 Histórico ({historicoCampeoes.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubAbaAdmin('post')}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-black transition-all ${
                        subAbaAdmin === 'post'
                          ? 'bg-pink-600 text-white shadow'
                          : 'text-pink-300/80 hover:text-white bg-emerald-950/60 border border-pink-500/30'
                      }`}
                    >
                      📸 Gerador de Post (Reis / Hat-Trick)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubAbaAdmin('patrocinadores')}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-black transition-all ${
                        subAbaAdmin === 'patrocinadores'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-emerald-300/80 hover:text-white bg-emerald-950/60 border border-emerald-500/30'
                      }`}
                    >
                      🤝 Patrocinadores ({patrocinadoresBanco.length})
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={alternarFinalizacao2027}
                      className={`text-[11px] font-black px-3 py-1.5 rounded-lg border transition-all ${
                        temporada2027Finalizada
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 hover:bg-emerald-500 hover:text-slate-950'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-400 hover:text-slate-950'
                      }`}
                    >
                      {temporada2027Finalizada ? '🔓 Reabrir Temp. 2027' : '🏁 Finalizar Temp. 2027'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutenticado(false)}
                      className="text-[11px] text-red-300 hover:text-red-200 px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-950/30"
                    >
                      🔒 Sair do Admin
                    </button>
                  </div>
                </div>

                {subAbaAdmin === 'historico' && (
                  <div className="max-w-4xl mx-auto space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-800 pb-3">
                      <div>
                        <h3 className="text-lg font-black text-purple-300">
                          🏆 Adicionar / Editar Edição no Histórico
                        </h3>
                        <p className="text-emerald-200/70 text-xs mt-0.5">
                          Salve ou atualize qualquer ano. As informações vão direto para a aba <strong>Histórico</strong>.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={puxarCampeoesAtuaisParaHistorico}
                        className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-3 py-2 rounded-xl shadow"
                      >
                        ⚡ Puxar Campeões {temporadaJogos} dos Rankings
                      </button>
                    </div>

                    <form onSubmit={handleSalvarHistorico} className="bg-[#02130e] p-4 rounded-2xl border border-purple-700/40 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-purple-300 mb-1">Ano da Edição:</label>
                          <input
                            type="number"
                            value={histAno}
                            onChange={(e) => setHistAno(e.target.value)}
                            placeholder="Ex: 2026"
                            className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs font-bold p-2 rounded-lg focus:outline-none"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-emerald-300 mb-1">⭐ Prêmio Mangabeira:</label>
                          <input
                            type="text"
                            value={histMangabeira}
                            onChange={(e) => setHistMangabeira(e.target.value)}
                            placeholder="Ex: Adriano (65 pts)"
                            className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-red-400 mb-1">⚽ Prêmio Brocador:</label>
                          <input
                            type="text"
                            value={histBrocador}
                            onChange={(e) => setHistBrocador(e.target.value)}
                            placeholder="Ex: Rodrigo (45 Gols)"
                            className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-amber-400 mb-1">🧤 Prêmio César:</label>
                          <input
                            type="text"
                            value={histCesar}
                            onChange={(e) => setHistCesar(e.target.value)}
                            placeholder="Ex: Tellê (79 pts)"
                            className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-1">
                          <label className="block text-[11px] font-bold text-purple-300 mb-1">🏆 Time Campeão:</label>
                          <input
                            type="text"
                            value={histTimeNome}
                            onChange={(e) => setHistTimeNome(e.target.value)}
                            placeholder="Ex: Cabo Verde"
                            className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold text-emerald-400 mb-1">Elenco do Time Campeão:</label>
                          <input
                            type="text"
                            value={histTimeElenco}
                            onChange={(e) => setHistTimeElenco(e.target.value)}
                            placeholder="Separe os nomes por vírgula..."
                            className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-teal-300 mb-1">🌟 Seleção do Ano:</label>
                        <input
                          type="text"
                          value={histSelecao}
                          onChange={(e) => setHistSelecao(e.target.value)}
                          placeholder="Separe os nomes por vírgula..."
                          className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={limparFormHistorico}
                          className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
                        >
                          Limpar Campos
                        </button>
                        <button
                          type="submit"
                          disabled={salvandoHist}
                          className="bg-purple-600 hover:bg-purple-500 text-white font-black text-xs px-5 py-2 rounded-xl shadow"
                        >
                          {salvandoHist ? 'Salvando...' : '💾 Salvar no Histórico'}
                        </button>
                      </div>
                    </form>

                    <div className="space-y-2">
                      <h4 className="text-xs font-black uppercase text-emerald-300">Edições existentes (clique em Editar para carregar no formulário):</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {historicoCampeoes.map(item => (
                          <div key={item.ano} className="bg-[#02130e] p-3 rounded-xl border border-emerald-800 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-black text-purple-300 text-sm">Edição {item.ano}</p>
                              <p className="text-[11px] text-emerald-200/70 truncate">
                                Mangabeira: {item.mangabeira} • Campeão: {item.timeCampeaoNome}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <button
                                type="button"
                                onClick={() => preencherFormHistorico(item)}
                                className="bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all"
                              >
                                ✏️ Editar
                              </button>
                              {historicoCampeoesBanco.some(b => String(b.ano) === String(item.ano)) && (
                                <button
                                  type="button"
                                  onClick={() => handleExcluirHistorico(item.ano)}
                                  className="bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/40 text-[10px] font-bold px-2 py-1 rounded-lg transition-all"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {subAbaAdmin === 'sumula' && (
                  <form onSubmit={handleSalvarJogo} className="space-y-5 max-w-4xl mx-auto">
                    <div className="flex justify-between items-center border-b border-emerald-800 pb-3">
                      <h3 className="text-lg font-black text-amber-300">
                        {jogoEditandoId ? '✏️ Editar Partida Existente' : '➕ Cadastrar Nova Partida'}
                      </h3>
                      {jogoEditandoId && (
                        <button type="button" onClick={resetForm} className="text-xs bg-red-500/20 text-red-300 border border-red-500/40 px-2.5 py-1 rounded-lg">
                          Cancelar Edição
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-emerald-400 mb-1">📅 Data do Jogo:</label>
                      <input 
                        type="date" 
                        value={dataJogo} 
                        onChange={(e) => setDataJogo(e.target.value)} 
                        className="bg-[#02130e] border border-emerald-700 text-white p-2 rounded-lg font-bold text-xs" 
                        required 
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#02130e] p-3 rounded-xl border border-red-900/60 space-y-3">
                        <p className="font-extrabold text-red-400 text-center uppercase tracking-wide text-xs">Time Vermelho</p>
                        <div>
                          <label className="block text-[11px] font-bold text-emerald-400 mb-1">🧤 Goleiro (Time Vermelho):</label>
                          <select 
                            value={goleiroA} 
                            onChange={(e) => setGoleiroA(e.target.value)} 
                            className="bg-emerald-950 text-white font-bold text-xs p-1.5 rounded-lg border border-emerald-700 w-full"
                          >
                            {GOLEIROS_OPCOES.map(g => <option key={g} value={g}>{g}</option>)}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-emerald-400 mb-1.5">⭐ Jogadores Titulares:</label>
                          <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto p-1.5 bg-emerald-950/60 rounded-lg border border-emerald-800">
                            {ASSOCIADOS_OPCOES.map(nome => (
                              <button 
                                type="button" 
                                key={nome} 
                                onClick={() => toggleJogador('A', nome)} 
                                className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${jogadoresA.includes(nome) ? 'bg-red-600 text-white font-bold border-red-500' : 'bg-[#02130e] text-emerald-200 border-emerald-800'}`}
                              >
                                {nome}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-amber-400 mb-1.5">🔄 Substitutos:</label>
                          <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto p-1.5 bg-emerald-950/60 rounded-lg border border-emerald-800">
                            {ASSOCIADOS_OPCOES.map(nome => (
                              <button 
                                type="button" 
                                key={nome} 
                                onClick={() => toggleSubstituto('A', nome)} 
                                className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${substitutosA.includes(nome) ? 'bg-amber-400 text-slate-950 font-bold border-amber-300' : 'bg-[#02130e] text-emerald-200/60 border-emerald-800'}`}
                              >
                                {nome}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#02130e] p-3 rounded-xl border border-slate-700 space-y-3">
                        <p className="font-extrabold text-slate-100 text-center uppercase tracking-wide text-xs">Time Branco</p>
                        <div>
                          <label className="block text-[11px] font-bold text-emerald-400 mb-1">🧤 Goleiro (Time Branco):</label>
                          <select 
                            value={goleiroB} 
                            onChange={(e) => setGoleiroB(e.target.value)} 
                            className="bg-emerald-950 text-white font-bold text-xs p-1.5 rounded-lg border border-emerald-700 w-full"
                          >
                            {GOLEIROS_OPCOES.map(g => <option key={g} value={g}>{g}</option>)}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-emerald-400 mb-1.5">⭐ Jogadores Titulares:</label>
                          <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto p-1.5 bg-emerald-950/60 rounded-lg border border-emerald-800">
                            {ASSOCIADOS_OPCOES.map(nome => (
                              <button 
                                type="button" 
                                key={nome} 
                                onClick={() => toggleJogador('B', nome)} 
                                className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${jogadoresB.includes(nome) ? 'bg-slate-200 text-slate-950 font-bold border-white' : 'bg-[#02130e] text-emerald-200 border-emerald-800'}`}
                              >
                                {nome}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-amber-400 mb-1.5">🔄 Substitutos:</label>
                          <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto p-1.5 bg-emerald-950/60 rounded-lg border border-emerald-800">
                            {ASSOCIADOS_OPCOES.map(nome => (
                              <button 
                                type="button" 
                                key={nome} 
                                onClick={() => toggleSubstituto('B', nome)} 
                                className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${substitutosB.includes(nome) ? 'bg-amber-400 text-slate-950 font-bold border-amber-300' : 'bg-[#02130e] text-emerald-200/60 border-emerald-800'}`}
                              >
                                {nome}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#02130e] p-3 rounded-xl border border-emerald-700 space-y-2">
                      <p className="font-extrabold text-amber-300 text-center uppercase tracking-wide text-xs">⚽ Lançamento de Gols Marcados (Incluindo Goleiros)</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <p className="text-[11px] font-bold text-red-400 mb-1.5">Atletas do Time Vermelho:</p>
                          <div className="space-y-1 max-h-44 overflow-y-auto">
                            {listaGolsTimeA.map(nome => (
                              <div key={nome} className="flex justify-between items-center bg-emerald-950/80 p-1.5 rounded-lg text-xs">
                                <span className={`font-bold text-[11px] ${nome === goleiroA ? 'text-amber-300' : 'text-white'}`}>
                                  {nome === goleiroA ? `🧤 ${nome}` : nome}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button type="button" onClick={() => handleGolsJogador(nome, -1)} className="bg-[#010a07] text-white font-black w-5 h-5 rounded flex items-center justify-center text-xs">-</button>
                                  <span className="font-black text-amber-300 w-3 text-center text-xs">{golsDetalhados[nome] || 0}</span>
                                  <button type="button" onClick={() => handleGolsJogador(nome, 1)} className="bg-emerald-500 text-slate-950 font-black w-5 h-5 rounded flex items-center justify-center text-xs">+</button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-[11px] font-bold text-slate-200 mb-1.5">Atletas do Time Branco:</p>
                          <div className="space-y-1 max-h-44 overflow-y-auto">
                            {listaGolsTimeB.map(nome => (
                              <div key={nome} className="flex justify-between items-center bg-emerald-950/80 p-1.5 rounded-lg text-xs">
                                <span className={`font-bold text-[11px] ${nome === goleiroB ? 'text-amber-300' : 'text-white'}`}>
                                  {nome === goleiroB ? `🧤 ${nome}` : nome}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button type="button" onClick={() => handleGolsJogador(nome, -1)} className="bg-[#010a07] text-white font-black w-5 h-5 rounded flex items-center justify-center text-xs">-</button>
                                  <span className="font-black text-amber-300 w-3 text-center text-xs">{golsDetalhados[nome] || 0}</span>
                                  <button type="button" onClick={() => handleGolsJogador(nome, 1)} className="bg-emerald-500 text-slate-950 font-black w-5 h-5 rounded flex items-center justify-center text-xs">+</button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-emerald-800">
                      <button type="submit" className="bg-emerald-500 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-lg hover:bg-emerald-400 transition-all text-xs">
                        💾 Salvar Súmula
                      </button>
                    </div>
                  </form>
                )}

                {subAbaAdmin === 'post' && (
                  <div>
                    <div className="mb-5 border-b border-emerald-900/70 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-black text-pink-300 flex items-center gap-2">
                          📸 Gerador Oficial de Post • Instagram (1080×1350)
                        </h2>
                        <p className="text-emerald-200/70 text-xs mt-0.5">
                          Escolha o modelo da postagem, centralize a foto e selecione os patrocinadores cadastrados.
                        </p>
                      </div>

                      <div className="flex gap-2 bg-[#02130e] p-1.5 rounded-xl border border-emerald-800">
                        <button
                          type="button"
                          onClick={() => trocarTipoArte('reis')}
                          className={`px-3.5 py-2 rounded-lg text-xs font-black transition-all ${
                            tipoArte === 'reis'
                              ? 'bg-emerald-500 text-slate-950 shadow'
                              : 'text-emerald-200/70 hover:text-white'
                          }`}
                        >
                          👑 Reis do Sábado
                        </button>
                        <button
                          type="button"
                          onClick={() => trocarTipoArte('hattrick')}
                          className={`px-3.5 py-2 rounded-lg text-xs font-black transition-all ${
                            tipoArte === 'hattrick'
                              ? 'bg-red-600 text-white shadow'
                              : 'text-red-300/80 hover:text-white'
                          }`}
                        >
                          ⚽ Hat-Trick (3+ Gols)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-5 bg-[#02130e] p-4 rounded-2xl border border-emerald-800 space-y-4">
                        <div>
                          <label className="block text-xs font-black uppercase text-pink-300 mb-1.5">
                            1. {tipoArte === 'hattrick' ? 'Foto do Craque do Hat-Trick:' : 'Foto Principal do Sábado:'}
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleUploadFotoPost}
                            className="block w-full text-xs text-emerald-100 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-pink-600 file:text-white hover:file:bg-pink-500 cursor-pointer bg-emerald-950/80 rounded-xl border border-emerald-800 p-1.5"
                          />
                        </div>

                        {fotoPostImg && (
                          <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-800 space-y-2.5">
                            <div className="flex justify-between items-center">
                              <span className="text-[11px] font-bold text-amber-300 uppercase">🎯 Enquadramento e Centralização</span>
                              <button
                                type="button"
                                onClick={() => { setZoomFoto(1); setOffsetX(0); setOffsetY(0); }}
                                className="text-[10px] bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded hover:bg-emerald-700"
                              >
                                Resetar
                              </button>
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] text-emerald-200 mb-0.5">
                                <span>Zoom da Foto</span>
                                <span>{Math.round(zoomFoto * 100)}%</span>
                              </div>
                              <input
                                type="range"
                                min="0.8"
                                max="2.2"
                                step="0.02"
                                value={zoomFoto}
                                onChange={(e) => setZoomFoto(parseFloat(e.target.value))}
                                className="w-full accent-amber-400"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] text-emerald-200 mb-0.5">
                                <span>Mover Horizontal</span>
                                <span>{offsetX}px</span>
                              </div>
                              <input
                                type="range"
                                min="-400"
                                max="400"
                                step="5"
                                value={offsetX}
                                onChange={(e) => setOffsetX(parseInt(e.target.value, 10))}
                                className="w-full accent-emerald-400"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] text-emerald-200 mb-0.5">
                                <span>Mover Vertical</span>
                                <span>{offsetY}px</span>
                              </div>
                              <input
                                type="range"
                                min="-400"
                                max="400"
                                step="5"
                                value={offsetY}
                                onChange={(e) => setOffsetY(parseInt(e.target.value, 10))}
                                className="w-full accent-emerald-400"
                              />
                            </div>
                          </div>
                        )}

                        {tipoArte === 'hattrick' && (
                          <div className="bg-red-950/30 p-3 rounded-xl border border-red-800/60 space-y-2.5">
                            <span className="block text-xs font-black uppercase text-red-300">
                              ⚽ Dados do Artilheiro (3+ Gols):
                            </span>
                            <div className="grid grid-cols-3 gap-2">
                              <div className="col-span-2">
                                <span className="block text-[10px] text-emerald-200 mb-1">Jogador:</span>
                                <input
                                  type="text"
                                  list="lista-atletas-hattrick"
                                  value={jogadorHatTrick}
                                  onChange={(e) => setJogadorHatTrick(e.target.value)}
                                  placeholder="Nome do atleta..."
                                  className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs font-bold p-2 rounded-lg focus:outline-none"
                                />
                                <datalist id="lista-atletas-hattrick">
                                  {ASSOCIADOS_OPCOES.map(nome => (
                                    <option key={nome} value={nome} />
                                  ))}
                                </datalist>
                              </div>
                              <div>
                                <span className="block text-[10px] text-emerald-200 mb-1">Gols na Partida:</span>
                                <input
                                  type="number"
                                  min="3"
                                  max="15"
                                  value={golsHatTrick}
                                  onChange={(e) => setGolsHatTrick(Number(e.target.value))}
                                  className="w-full bg-emerald-950 border border-emerald-700 text-amber-300 text-center text-xs font-black p-2 rounded-lg focus:outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2.5">
                          <label className="block text-xs font-black uppercase text-amber-300">
                            2. Textos e Dizeres da Arte:
                          </label>

                          <div>
                            <span className="block text-[11px] text-emerald-300 mb-1">Título da Faixa:</span>
                            <input
                              type="text"
                              value={tituloPost}
                              onChange={(e) => setTituloPost(e.target.value)}
                              className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs font-bold p-2 rounded-lg focus:outline-none"
                            />
                          </div>

                          <div>
                            <span className="block text-[11px] text-emerald-300 mb-1">Dizer Criativo (Frase de Destaque):</span>
                            <input
                              type="text"
                              value={subtituloPost}
                              onChange={(e) => setSubtituloPost(e.target.value)}
                              className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                            />
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {(tipoArte === 'hattrick' ? FRASES_HATTRICK : FRASES_REIS).map((frase) => (
                                <button
                                  key={frase}
                                  type="button"
                                  onClick={() => setSubtituloPost(frase)}
                                  className="text-[10px] bg-emerald-900/70 hover:bg-emerald-700 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-700/60 transition-colors"
                                >
                                  {frase}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="block text-[11px] text-emerald-300 mb-1">Selo de Data / Rodada:</span>
                            <input
                              type="text"
                              value={dataPostTexto}
                              onChange={(e) => setDataPostTexto(e.target.value)}
                              className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-800 space-y-2">
                          <div className="flex justify-between items-center">
                            <label className="block text-xs font-black uppercase text-emerald-300">
                              3. Patrocinadores na Arte ({patrocinadoresSelecionadosIds.length}/6):
                            </label>
                            <button
                              type="button"
                              onClick={() => setSubAbaAdmin('patrocinadores')}
                              className="text-[10px] bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-2 py-0.5 rounded"
                            >
                              + Gerenciar Banco
                            </button>
                          </div>

                          {patrocinadoresBanco.length === 0 ? (
                            <p className="text-[11px] text-emerald-200/70">
                              Nenhum patrocinador cadastrado ainda. Clique em <strong>"+ Gerenciar Banco"</strong> para salvar as logos permanentes.
                            </p>
                          ) : (
                            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pt-1">
                              {patrocinadoresBanco.map((pat) => {
                                const ativo = patrocinadoresSelecionadosIds.includes(pat.id);
                                return (
                                  <button
                                    key={pat.id}
                                    type="button"
                                    onClick={() => togglePatrocinadorNaArte(pat.id)}
                                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${
                                      ativo
                                        ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow'
                                        : 'bg-[#02130e] text-emerald-200/70 border-emerald-800'
                                    }`}
                                  >
                                    <img src={pat.logoBase64} alt={pat.nome} className="w-4 h-4 object-contain bg-white rounded-sm p-0.5" />
                                    <span>{pat.nome}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="space-y-2 pt-1">
                          <button
                            type="button"
                            disabled={gerandoImagem}
                            onClick={handleBaixarPost}
                            className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black py-3 px-4 rounded-xl shadow-xl transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                          >
                            {gerandoImagem ? '⏳ Gerando imagem...' : `⬇️ Baixar Imagem Pronta (${tipoArte === 'hattrick' ? 'Hat-Trick' : 'Reis do Sábado'})`}
                          </button>

                          <button
                            type="button"
                            disabled={gerandoImagem}
                            onClick={handleAbrirImagemCelular}
                            className="w-full bg-emerald-800/90 hover:bg-emerald-700 text-emerald-100 border border-emerald-500/50 font-bold py-2.5 px-4 rounded-xl shadow transition-all text-xs flex items-center justify-center gap-2 disabled:opacity-60"
                          >
                            📱 Abrir Foto em Tela Cheia (Celular / iPhone)
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-7 flex flex-col items-center bg-[#02130e] p-4 rounded-2xl border border-emerald-800">
                        <span className="text-[11px] font-bold uppercase text-emerald-400 mb-2 tracking-wider">
                          Pré-visualização em Alta Resolução (1080 × 1350 px)
                        </span>
                        <div className="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-2xl border-2 border-emerald-700/80">
                          <canvas
                            ref={canvasRef}
                            width={1080}
                            height={1350}
                            className="w-full h-auto block"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {subAbaAdmin === 'patrocinadores' && (
                  <div className="max-w-4xl mx-auto space-y-6">
                    <div className="border-b border-emerald-800 pb-3">
                      <h3 className="text-lg font-black text-emerald-300">
                        🤝 Banco Oficial de Patrocinadores
                      </h3>
                      <p className="text-emerald-200/70 text-xs mt-0.5">
                        Cadastre as logos uma única vez. Elas ficarão salvas na nuvem para serem usadas automaticamente em todas as postagens de Reis do Sábado e Hat-Trick.
                      </p>
                    </div>

                    <form onSubmit={handleCadastrarPatrocinador} className="bg-[#02130e] p-4 rounded-2xl border border-emerald-800 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-bold text-emerald-300 mb-1">Nome do Patrocinador:</label>
                        <input
                          type="text"
                          value={novoPatrocinadorNome}
                          onChange={(e) => setNovoPatrocinadorNome(e.target.value)}
                          placeholder="Ex: Olimpo, R2Limpe, Trick..."
                          className="w-full bg-emerald-950 border border-emerald-700 text-white text-xs p-2 rounded-lg focus:outline-none"
                          required
                        />
                      </div>

                      <div className="sm:col-span-5">
                        <label className="block text-[11px] font-bold text-emerald-300 mb-1">Imagem da Logo (PNG ou JPG):</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setNovoPatrocinadorFile(e.target.files?.[0] || null)}
                          className="block w-full text-xs text-emerald-100 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-600 file:text-white bg-emerald-950 rounded-lg border border-emerald-800 p-1"
                          required
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <button
                          type="submit"
                          disabled={salvandoPatrocinador}
                          className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2.5 px-3 rounded-lg shadow transition-all"
                        >
                          {salvandoPatrocinador ? 'Salvando...' : '➕ Salvar no Banco'}
                        </button>
                      </div>
                    </form>

                    {patrocinadoresBanco.length === 0 ? (
                      <div className="text-center py-8 bg-[#02130e] rounded-2xl border border-emerald-900">
                        <p className="text-sm font-bold text-emerald-300">Nenhum patrocinador salvo no banco ainda.</p>
                        <p className="text-xs text-emerald-200/60 mt-1">Adicione os patrocinadores no formulário acima para deixá-los disponíveis em todas as postagens.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {patrocinadoresBanco.map((pat) => (
                          <div key={pat.id} className="bg-[#02130e] p-3 rounded-xl border border-emerald-800 flex flex-col items-center justify-between gap-2 shadow">
                            <div className="w-full h-24 bg-white rounded-lg p-2 flex items-center justify-center">
                              <img src={pat.logoBase64} alt={pat.nome} className="max-h-full max-w-full object-contain" />
                            </div>
                            <p className="font-extrabold text-white text-xs text-center truncate w-full">{pat.nome}</p>
                            <button
                              type="button"
                              onClick={() => handleExcluirPatrocinador(pat.id)}
                              className="w-full bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/40 text-[11px] font-bold py-1 rounded-lg transition-all"
                            >
                              🗑️ Excluir
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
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