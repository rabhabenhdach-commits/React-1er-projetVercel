import React, { Component } from 'react'
import './index.css'
export default class QuizVocabulaire extends Component {
    constructor() {
        super();
        this.mots = [
            { fr: 'maison', ang: 'house' },
            { fr: 'chien', ang: 'dog' },
            { fr: 'chat', ang: 'cat' },
            { fr: 'voiture', ang: 'car' },
            { fr: 'arbre', ang: 'tree' },
            { fr: 'livre', ang: 'book' },
            { fr: 'école', ang: 'school' },
            { fr: 'eau', ang: 'water' },
            { fr: 'soleil', ang: 'sun' },
            { fr: 'lune', ang: 'moon' }
        ];
        this.state = {
            choix: [],
            nbrCorrects: 0,
            nbrErrones: 0,
            aRepondu: false,
            indiceMot: 0,
            isCorrect: false,
            indiceButton: -1
        }
    }
    suivant() {
        // console.log('suivant : ', this.state);
        this.setState(
            {
                indiceMot: this.state.indiceMot < this.mots.length - 1 ? this.state.indiceMot + 1 : 0,
                aRepondu: false,
            },
            () => this.genererMot()
        )
    }
    genererMot() {
        const indices = [this.state.indiceMot];
        while (indices.length < 4) {
            const n = Math.floor(Math.random() * (this.mots.length - 1)) + 1;
            if (!indices.includes(n))
                indices.push(n)
        }
        indices.sort(() => Math.random() - 0.5);
        this.setState({ choix: indices })
        // console.log(this.state.choix);
    }
    componentDidMount() {
        this.genererMot()
        // console.log('Debut : ', this.state);
    }
    verifierReponse(index,indiceButton) {
        if (this.mots[index].ang == this.mots[this.state.indiceMot].ang)
            this.setState({
                isCorrect: true,
                aRepondu: true,
                nbrCorrects: this.state.nbrCorrects + 1,
                indiceButton:indiceButton
            })
        else {
            this.setState({
                isCorrect: false,
                aRepondu: true,
                nbrErrones: this.state.nbrErrones + 1,
                indiceButton:indiceButton
            })
        }
    }
    render() {
        return (
            <div
                className='quiz'
            >
                <h1>QuizVocabulaire</h1>
                <h3>Quel est le mot anglais pour "<span>{this.mots[this.state.indiceMot].fr}</span>" ?</h3>

                {
                    this.state.choix.map((i, indexB) =>
                        <button
                            key={indexB}
                            style={{ background:indexB==this.state.indiceButton && this.state.aRepondu ? (this.state.isCorrect ? 'green' : 'red') : 'transparent' }}
                            onClick={() => this.verifierReponse(i,indexB)}
                        >
                            {
                                this.mots[i].ang
                            }
                        </button>
                    )

                }
                <p
                    style={{ color: 'green' }}
                >
                    Réponses correctes : {this.state.nbrCorrects}
                </p>
                <p
                    style={{ color: 'red' }}
                >
                    Réponses erronées : {this.state.nbrErrones}
                </p>
                <button
                    disabled={!this.state.aRepondu}
                    onClick={() => this.suivant()}
                >
                    Suivant
                </button>
            </div>)
    }
}
