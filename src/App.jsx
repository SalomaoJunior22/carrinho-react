
import { useState } from 'react'

const produtos = [
  { id: 1, nome: 'Camiseta', preco: 49.9 },
  { id: 2, nome: 'Boné', preco: 29.9 },
  { id: 3, nome: 'Tênis', preco: 199.9 },
  { id: 4, nome: 'Mochila', preco: 89.9 },
]

function App() {
  const [contador, setContador] = useState(0)
  const [carrinho, setCarrinho] = useState([])

  const [idAdicionado, setIdAdicionado] = useState(null)
  const [nome, setNome] = useState('')
  const [erroNome, setErroNome] = useState(false)

  function adicionarAoCarrinho(produto) {
    setCarrinho([...carrinho, produto])
    setIdAdicionado(produto.id)
    setTimeout(() => setIdAdicionado(null), 1000)
  }

  function removerDoCarrinho(indiceParaRemover) {
    setCarrinho(carrinho.filter((item, indice) => indice !== indiceParaRemover))
  }

  const total = carrinho.reduce((acumulado, item) => acumulado + item.preco, 0)

  function finalizarCompra() {
    if (nome.trim() === '') {
      setErroNome(true)
    } else {
      setErroNome(false)
    }
  }

  return (

    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800">Parte 1: Contador</h1>

      <p className="text-6xl font-bold text-blue-600">{contador}</p>

      <div className="flex gap-4">
        <button
          onClick={() => setContador(contador - 1)}
          className="px-6 py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600"
        >
          Diminuir
        </button>

        <button
          onClick={() => setContador(contador + 1)}
          className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600"
        >
          Aumentar
        </button>
      </div>

      <h2 className="text-2xl font-bold text-gray-800">Parte 2: Produtos</h2>
      <p className="text-gray-800">Itens no carrinho: {carrinho.length}</p>
      <div className="bg-white p-4 rounded-lg shadow w-80">
        <h3 className="font-bold text-gray-800 mb-2">Meu carrinho</h3>

        {carrinho.length === 0 && (
          <p className="text-gray-500">O carrinho está vazio.</p>
        )}

        {carrinho.map((item, indice) => (
          <div key={indice} className="flex justify-between text-gray-800">
            <span>{item.nome}</span>
            <span>
              R$ {item.preco.toFixed(2)}
              <button
                onClick={() => removerDoCarrinho(indice)}
                className="ml-3 text-red-600 font-semibold hover:text-red-800"
              >
                Remover
              </button>
            </span>
          </div>
        ))}
        <p className="mt-3 pt-3 border-t font-bold text-gray-800">
          Total: R$ {total.toFixed(2)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="bg-white p-4 rounded-lg shadow flex flex-col items-center gap-2"
          >
            <p className="font-semibold text-gray-800">{produto.nome}</p>
            <p className="text-gray-600">R$ {produto.preco.toFixed(2)}</p>
            <button
              onClick={() => adicionarAoCarrinho(produto)}
              className={
                idAdicionado === produto.id
                  ? "px-4 py-2 rounded-lg bg-green-500 text-white font-semibold"
                  : "px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
              }
            >
              {idAdicionado === produto.id ? "Adicionado ✓" : "Adicionar"}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-lg shadow w-80">
        <h3 className="font-bold text-gray-800 mb-2">Checkout</h3>

        <label className="block text-gray-800 mb-1">Nome</label>
        <input
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          placeholder="Digite seu nome"
          className={
            erroNome
              ? "w-full p-2 border-2 border-red-500 rounded-lg"
              : "w-full p-2 border border-gray-300 rounded-lg"
          }
        />

        {erroNome && (
          <p className="mt-1 text-sm text-red-600">O nome é obrigatório</p>
        )}

        <button
          onClick={finalizarCompra}
          className="mt-3 w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >
          Finalizar compra
        </button>
      </div>

    </div>
  )
}

export default App
