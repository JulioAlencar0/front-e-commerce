import './App.css'
import logoMarket from './assets/freepik-linear-minimalist-supermarket-shopping-cart-logo-20250902132531aNXl.png'

function App() {
  return (
    <div id='container'>

<div className='cabeçalho'>
    <div className='logomarca'>
        <img className='logo' src={logoMarket} alt="" />
    </div> 

    <input id='input' type="text" placeholder='Pesquise um produto aqui...' />
    <button className='btnCadastro'>Cadastre seu produto</button>
</div>

     <div id='boxCategoria'>
      <button className='btn1'>Todas as Categorias</button>
      <button className='btn'>Padaria</button>
      <button className='btn'>Congelados</button>
      <button className='btn'>Açougue</button>
      <button className='btn'>Hortifruti</button>
      <button className='btn'>Bebidas Alcoólicas</button>
      <button className='btn'>Limpeza</button>
     </div>

    <div class="BoxProdutos">
    <h1>Catálogo de produtos</h1>
    <div class="grid">
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>
      <div class="card"></div>

    </div>
  </div>
    </div>
  )
}

export default App
