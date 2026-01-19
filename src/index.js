// import React from 'react';
// import './index.css'
// import ReactDOM from 'react-dom/client'
// import 'bootstrap/dist/css/bootstrap.min.css'
// import Dashboard from './Pages.js/Dashboard';
// import FormCommande from './TP_gestionCommandes/components/Commande/FormCommande';
// import { Provider } from 'react-redux';
// import store from './Exercice BD Redux Thunk/Redux/store';
// import App from './TP_gestionCommandes/components/App';
// import { BrowserRouter } from 'react-router-dom';
// import ListeUser from './Exercice BD Redux Thunk/Composants/ListeUser';

// const root = ReactDOM.createRoot(document.getElementById('root'))

// // const style1 = { listStyleType: 'none', color: 'blue' };
// // const stagiaires = ['rabha', 'nada', 'merieme', 'farah', 'malak'];
// // const couleurs = ['red', 'blue'];

// // const style2 = { listStyleType: 'circle', color: 'green' };

// // const ListeElements = function(props) { // composant
// //     return ( <
// //         ul className = "liste"
// //         id = "liste1"
// //         style = { props.style } > {
// //             props.liste.map((st, index) => ( <
// //                 li key = { index } > { st } < /li>
// //             ))
// //         } <
// //         /ul>
// //     );
// // };

// // root.render( <
// //     div >
// //     <
// //     ListeElements liste = { stagiaires }
// //     style = { style1 }
// //     /> <
// //     ListeElements liste = { couleurs }
// //     style = { style2 }
// //     /> < /
// //     div >
// // <ListeProduits /><h1>Q 3 :</h1><SyntheseProduits />
// // <QuizVocabulaire /></div><ExQuizVocabulaire /><FormulaireInsc /> <br/>
//     //<><App/>< BrowserRouter>
    
//     // <Routes>
//     // <Route path='/' element={<OrdinateursRoutage/>}/>
//     // <Route path='/Ord/:id' element={<Ordinateur/>}/>
//   //   // </Routes>
//   //   // </Browse<App/><Provider store={store}>
//   //   <BrowserRouter>
//   //     <Routes>
//   //       <Route path='/' element={<ListeProjets/>} />
//   //       <Route path='/modifier/:idprojet' element={<ModifierProjet/>}/>
//   //     </Routes>
//   //   </BrowserRouter>
//   // </Provider>rRouter><Dashboard/><DetailsUtilisaeur1/><DetailsUtilisateur /> <AjoutArticle/><FormulaireInsciption/>
    




//  root.render(
//   <Provider store={store}>
//     <BrowserRouter>
//     <ListeUser /></BrowserRouter>
//     </Provider>
// );
import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css'


import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from './tp-thunk-avec-toolkit/components/App';
import store from './tp-thunk-avec-toolkit/redux/store';
// import Button from './Styled Components/Button';
// import Button2 from './Styled Components/Button2';
// import { ThemeProvider } from 'styled-components';
// import { theme } from './Styled Components/Theme';
// import Text from './Styled Components/Text';
// import Select from './Creation des balises personnel/Select';
// import RadioGroup from './Creation des balises personnel/RadioGroup';



const root = ReactDOM.createRoot(document.getElementById('root'));


// const radios = [
//     { text: 'Option 1', value: 'option1', checked: true },
//     { text: 'Option 2', value: 'option2', checked: false },
//     { text: 'Option 3', value: 'option3', checked: false },
// ];

root.render(
    <Provider store={store}>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </Provider>

    // <ThemeProvider theme={theme}>
    //     <Button2 primary value="Valider"/>
    //     <Button2 primary={false} value="Anuller"/><br/><br/><br/>
    //     <Text theme={theme.primary}>This is primary themed text.</Text>
    //     <Text theme={theme.secondary}>This is secondary themed text.</Text>
    // </ThemeProvider>
    // creation d'un balise personnel
    
    // <Select options={['a','b','c']} defaultValue = {2}/>

    // <RadioGroup radios={radios} name="exampleRadio1" />
    // <RadioGroup radios={radios} name="fswef" />
    // <RadioGroup radios={radios} name="sdfsfsef" />



);

