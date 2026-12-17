const { createApp, ref } = Vue;

createApp({
  setup() {
    const marca = ref('MPS Mais Peças e Acessórios');
    const heroTitulo = ref('Tudo para o seu carro em um só lugar');
    const heroSubtitulo = ref('Venda de peças e acessórios automotivos com serviços completos de mecânica e elétrica.');
    const anoAtual = new Date().getFullYear();

    const pecas = ref([
      {
        icone: '⚙️',
        titulo: 'Peças de Motor e Suspensão',
        descricao: 'Correias, filtros, amortecedores, velas, pastilhas e discos de freio para diversas marcas.'
      },
      {
        icone: '🔋',
        titulo: 'Elétrica e Baterias',
        descricao: 'Baterias, lâmpadas, alternadores, motores de partida, fusíveis e sensores automotivos.'
      },
      {
        icone: '✨',
        titulo: 'Acessórios Automotivos',
        descricao: 'Palhetas, tapetes, óleos lubrificantes, aditivos e itens para deixar seu carro equipado.'
      }
    ]);

    const servicos = ref([
      {
        icone: '🔧',
        titulo: 'Mecânica Geral',
        descricao: 'Revisão preventiva, troca de óleo e filtros, freios, suspensão, embreagem e alinhamento.'
      },
      {
        icone: '⚡',
        titulo: 'Elétrica Automotiva',
        descricao: 'Diagnóstico de falhas elétricas, manutenção de alternador, motor de arranque e iluminação.'
      },
      {
        icone: '🚗',
        titulo: 'Injeção Eletrônica',
        descricao: 'Leitura com scanner, limpeza de bicos e solução de falhas no desempenho e consumo.'
      }
    ]);

    const form = ref({
      nome: '',
      telefone: '',
      tipo: 'Peças e Acessórios',
      mensagem: ''
    });

    const mensagemSucesso = ref('');

    function irPara(secaoId) {
      document.getElementById(secaoId).scrollIntoView({ behavior: 'smooth' });
    }

    function enviarOrcamento() {
      mensagemSucesso.value = `Obrigado, ${form.value.nome}! Recebemos seu pedido de "${form.value.tipo}" e entraremos em contato pelo número ${form.value.telefone}.`;
      form.value = {
        nome: '',
        telefone: '',
        tipo: 'Peças e Acessórios',
        mensagem: ''
      };
    }

    return {
      marca,
      heroTitulo,
      heroSubtitulo,
      anoAtual,
      pecas,
      servicos,
      form,
      mensagemSucesso,
      irPara,
      enviarOrcamento
    };
  }
}).mount('#app');