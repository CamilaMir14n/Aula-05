import './App.css'
import Card from './components/Card'
import avatar from './assets/Toy Story 1.jpg'
import avatarN from './assets/Toy Story 2.jpg'
import avatarM from './assets/Toy Story 3.jpg'
import avatarP from './assets/Toy Story 4.jpg'
import avatarZ from './assets/Toy Story 5.jpg'

function App() {
  return(
    <>
    <Card
    nome="Toy Story"
    avatar={avatar}
    descricao="O aniversário do garoto Andy está chegando e seus 
    brinquedos ficam nervosos, temendo que ele ganhe novos 
    brinquedos que possam substituí-los. Liderados pelo caubói 
    Woody, o brinquedo predileto de Andy, eles recebem Buzz 
    Lightyear, o boneco de um patrulheiro espacial, que logo 
    passa a receber mais atenção do garoto. Com ciúmes, Woody 
    tenta ensiná-lo uma lição, mas Buzz cai pela janela. É o
    início da aventura do caubói, que precisa resgatar Buzz 
    para limpar sua barra com os outros brinquedos."

    nomeN="Toy Story 2"
    avatarN={avatarN}
    descricaoN="Woody tenta salvar um brinquedo que acaba indo parar 
    em um bazar de usados, mas termina por ser sequestrado por um 
    colecionador que pretende vendê-lo a um museu japonês. Na casa 
    do sequestrador, Woody descobre que, no passado, foi protagonista 
    de um famoso seriado de TV e por isso é um brinquedo muito valioso. 
    Ele conhece os demais integrantes de sua coleção e, enquanto isso, 
    os demais brinquedos, liderados por Buzz Lightyear, partem em uma 
    atrapalhada operação de resgate."

    nomeM="Toy Story 3"
    avatarM={avatarM}
    descricaoM="Com seu amado Andy se preparando para ir para 
    a universidade, Woody, Buzz Lightyear e o restante dos brinquedos 
    enfrentam o seu maior medo: serem esquecidos quando são colocados 
    no sótão. Mas, por engano, acabam no meio-fio. Woody, o único 
    escolhido para acompanhar Andy, percebe o erro e salva a gangue, 
    mas os brinquedos acabam em uma creche. Lá, todos percebem que 
    existe um lugar com brincadeiras infinitas, mas os pequenos são 
    incontroláveis e Woody e sua turma decidem planejar uma grande fuga."

    nomeP="Toy Story 4"
    avatarP={avatarP}
    descricaoP="Woody, Buzz Lightyear e o resto da turma embarcam em uma 
    viagem com Bonnie e um novo brinquedo chamado Forky. A aventura logo 
    se transforma em uma reunião inesperada quando o ligeiro desvio que 
    Woody faz o leva ao seu amigo há muito perdido, Bo Peep."

    nomeZ="Toy Story 5"
    avatarZ={avatarZ}
    descricaoZ="O trabalho de Buzz, Woody, Jessie e do resto da turma 
    fica exponencialmente mais difícil quando eles enfrentam uma nova 
    ameaça na hora da brincadeira." 
    />
    </>
  )
}
export default App