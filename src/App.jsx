import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, Calendar, PieChart as PieChartIcon, Plus, Trash2 } from 'lucide-react';
import './App.css';

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

function App() {
  const [dadosFinanceiros, setDadosFinanceiros] = useState(() => {
    const saved = localStorage.getItem('financeiro');
    return saved ? JSON.parse(saved) : {
      meses: MESES.map((mes, idx) => ({
        nome: mes,
        receita: 0,
        despesa: 0,
        investimentos: 0,
        orcamento: 9000 + (idx * 50)
      })),
      receitas: [],
      despesas: [],
      orcamentoAnual: 106910
    };
  });

  const [mesSelecionado, setMesSelecionado] = useState(new Date().getMonth());
  const [modalAberto, setModalAberto] = useState(null);
  const [novaTransacao, setNovaTransacao] = useState({ descricao: '', valor: '', categoria: '' });

  useEffect(() => {
    localStorage.setItem('financeiro', JSON.stringify(dadosFinanceiros));
  }, [dadosFinanceiros]);

  const mesAtual = dadosFinanceiros.meses[mesSelecionado];

  const totais = dadosFinanceiros.meses.reduce((acc, mes) => ({
    receita: acc.receita + mes.receita,
    despesa: acc.despesa + mes.despesa,
    investimentos: acc.investimentos + mes.investimentos,
    orcamento: acc.orcamento + mes.orcamento
  }), { receita: 0, despesa: 0, investimentos: 0, orcamento: 0 });

  const diferenca = mesAtual.receita - mesAtual.despesa;
  const saldoDisponivel = diferenca - mesAtual.investimentos;

  const adicionarTransacao = (tipo) => {
    if (!novaTransacao.descricao || !novaTransacao.valor) return;

    const valor = parseFloat(novaTransacao.valor);
    const novosMeses = [...dadosFinanceiros.meses];

    if (tipo === 'receita') {
      novosMeses[mesSelecionado].receita += valor;
      setDadosFinanceiros({
        ...dadosFinanceiros,
        meses: novosMeses,
        receitas: [...dadosFinanceiros.receitas, { mes: mesSelecionado, ...novaTransacao, valor, data: new Date() }]
      });
    } else if (tipo === 'despesa') {
      novosMeses[mesSelecionado].despesa += valor;
      setDadosFinanceiros({
        ...dadosFinanceiros,
        meses: novosMeses,
        despesas: [...dadosFinanceiros.despesas, { mes: mesSelecionado, ...novaTransacao, valor, data: new Date() }]
      });
    } else if (tipo === 'investimento') {
      novosMeses[mesSelecionado].investimentos += valor;
      setDadosFinanceiros({
        ...dadosFinanceiros,
        meses: novosMeses
      });
    }

    setNovaTransacao({ descricao: '', valor: '', categoria: '' });
    setModalAberto(null);
  };

  const dadosGraficoMensal = dadosFinanceiros.meses.map(mes => ({
    nome: mes.nome.substring(0, 3),
    Receita: mes.receita,
    Despesa: mes.despesa,
    Investimentos: mes.investimentos,
    Diferença: mes.receita - mes.despesa
  }));

  const dadosPizza = [
    { name: 'Despesas', value: mesAtual.despesa },
    { name: 'Investimentos', value: mesAtual.investimentos },
    { name: 'Disponível', value: Math.max(0, saldoDisponivel) }
  ];

  return (
    <div className="app">
      <header className="header">
        <h1><DollarSign size={32} /> Controle Financeiro</h1>
        <div className="mes-selector">
          <Calendar size={20} />
          <select value={mesSelecionado} onChange={(e) => setMesSelecionado(Number(e.target.value))}>
            {MESES.map((mes, idx) => (
              <option key={idx} value={idx}>{mes}</option>
            ))}
          </select>
        </div>
      </header>

      <div className="dashboard">
        <div className="cards">
          <div className="card receita">
            <div className="card-header">
              <h3>Receitas</h3>
              <TrendingUp size={24} />
            </div>
            <p className="valor">R$ {mesAtual.receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            <button className="btn-add" onClick={() => setModalAberto('receita')}>
              <Plus size={16} /> Adicionar Receita
            </button>
          </div>

          <div className="card despesa">
            <div className="card-header">
              <h3>Despesas</h3>
              <TrendingDown size={24} />
            </div>
            <p className="valor">R$ {mesAtual.despesa.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            <button className="btn-add" onClick={() => setModalAberto('despesa')}>
              <Plus size={16} /> Adicionar Despesa
            </button>
          </div>

          <div className="card investimento">
            <div className="card-header">
              <h3>Investimentos</h3>
              <PieChartIcon size={24} />
            </div>
            <p className="valor">R$ {mesAtual.investimentos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            <button className="btn-add" onClick={() => setModalAberto('investimento')}>
              <Plus size={16} /> Adicionar Investimento
            </button>
          </div>

          <div className="card saldo">
            <div className="card-header">
              <h3>Saldo Disponível</h3>
              <DollarSign size={24} />
            </div>
            <p className={`valor ${saldoDisponivel >= 0 ? 'positivo' : 'negativo'}`}>
              R$ {saldoDisponivel.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <small>Diferença: R$ {diferenca.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</small>
          </div>
        </div>

        <div className="graficos">
          <div className="grafico">
            <h3>Visão Anual</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dadosGraficoMensal}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nome" />
                <YAxis />
                <Tooltip formatter={(value) => `R$ ${value.toLocaleString('pt-BR')}`} />
                <Legend />
                <Bar dataKey="Receita" fill="#4ade80" />
                <Bar dataKey="Despesa" fill="#f87171" />
                <Bar dataKey="Investimentos" fill="#60a5fa" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grafico">
            <h3>Distribuição do Mês</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dadosPizza}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {dadosPizza.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `R$ ${value.toLocaleString('pt-BR')}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grafico">
            <h3>Evolução da Diferença</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dadosGraficoMensal}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nome" />
                <YAxis />
                <Tooltip formatter={(value) => `R$ ${value.toLocaleString('pt-BR')}`} />
                <Legend />
                <Line type="monotone" dataKey="Diferença" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="resumo-anual">
          <h3>Resumo Anual</h3>
          <div className="resumo-cards">
            <div className="resumo-item">
              <span>Receita Total</span>
              <strong>R$ {totais.receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
            </div>
            <div className="resumo-item">
              <span>Despesas Totais</span>
              <strong>R$ {totais.despesa.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
            </div>
            <div className="resumo-item">
              <span>Investimentos Totais</span>
              <strong>R$ {totais.investimentos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
            </div>
            <div className="resumo-item">
              <span>Saldo Final</span>
              <strong className={totais.receita - totais.despesa - totais.investimentos >= 0 ? 'positivo' : 'negativo'}>
                R$ {(totais.receita - totais.despesa - totais.investimentos).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {modalAberto && (
        <div className="modal-overlay" onClick={() => setModalAberto(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Adicionar {modalAberto === 'receita' ? 'Receita' : modalAberto === 'despesa' ? 'Despesa' : 'Investimento'}</h2>
            <input
              type="text"
              placeholder="Descrição"
              value={novaTransacao.descricao}
              onChange={(e) => setNovaTransacao({ ...novaTransacao, descricao: e.target.value })}
            />
            <input
              type="number"
              placeholder="Valor (R$)"
              value={novaTransacao.valor}
              onChange={(e) => setNovaTransacao({ ...novaTransacao, valor: e.target.value })}
            />
            <input
              type="text"
              placeholder="Categoria"
              value={novaTransacao.categoria}
              onChange={(e) => setNovaTransacao({ ...novaTransacao, categoria: e.target.value })}
            />
            <div className="modal-buttons">
              <button onClick={() => adicionarTransacao(modalAberto)} className="btn-confirmar">
                Adicionar
              </button>
              <button onClick={() => setModalAberto(null)} className="btn-cancelar">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
