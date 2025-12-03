import { expect } from "chai";
import numeroMultiplo from '../numero.js';
//Utilizando o mocha
describe('Função Multiplicar número',()=>{
    it('deve retornar true quando for múltiplo de 3',()=>{
        //Utilizando o Chai
        expect(numeroMultiplo(3)).to.be.true;
        expect(numeroMultiplo(9)).to.be.true;
        expect(numeroMultiplo(12)).to.be.true;
    });
    it('deve retornar false quando não for múltiplo de 3',()=>{
       //Utilizando o Chai
       expect(numeroMultiplo(2)).to.be.false;
       expect(numeroMultiplo(4)).to.be.false;
       expect(numeroMultiplo(7)).to.be.false;
    });
});