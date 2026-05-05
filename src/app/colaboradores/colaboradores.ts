import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-colaboradores',
  imports: [FormsModule],
  templateUrl: './colaboradores.html',
  styleUrl: './colaboradores.css',
})
export class Colaboradores {
  [x: string]: any;
  colaboradores: string[] = ["José Silva", "Maria Souza", "Joana Romão"];
  dataNascimento: string[] = ["01/01/1980", "02/02/1981", "03/03/1982"];
  valorHora: number[] = [40, 45, 55];
  quantidadeHoras: number[] = [160, 168, 155];
  valeRefeicao: number[] = [500, 500, 500];
  valeTransporte: number[] = [300, 300, 300];
  planoSaude: number[] = [150, 100, 200];
  
  nome: string = "";
  nascimento: string = "";
  hora: number | null = null;
  quantidade: number | null = null;;
  refeicao: number | null = null;
  transporte: number | null = null;
  saude: number | null = null;


  indiceParaEditar: number = -1;

  salvar(): void {
    if (this.indiceParaEditar === -1) {
      this.cadastrar();
    } else {
      this.editar();
    }

    this.nome = "";
    this.nascimento = "";
    this.hora = null;
    this.quantidade = null;
    this.refeicao = null;
    this.transporte = null;
    this.saude = null;
  }

  cadastrar(): void {
    if(this.hora === null){
      alert("Campo de valor da hora deve ser preenchido");
      return;
    }

    if(this.quantidade === null){
      alert("Campo de quantidade de horas deve ser preenchido");
      return;
    }

    if(this.refeicao === null){
      alert("Campo de vale refeição deve ser preenchido");
      return;
    }

    if(this.transporte === null){
      alert("Campo de vale transporte deve ser preenchido");
      return;
    }

    if(this.saude === null){
      alert("Campo de valor do plano de saúde deve ser preenchido");
      return;
    }



    this.colaboradores.push(this.nome);
    this.dataNascimento.push(this.nascimento);
    this.valorHora.push(this.hora);
    this.quantidadeHoras.push(this.quantidade);
    this.valeRefeicao.push(this.refeicao);
    this.valeTransporte.push(this.transporte);
    this.planoSaude.push(this.saude);


    alert("Colaborador cadastrado com sucesso");
  }

  editar(): void {
      if(this.hora === null){
      alert("Campo de valor da hora deve ser preenchido");
      return;
    }

    if(this.quantidade === null){
      alert("Campo de quantidade de horas deve ser preenchido");
      return;
    }

    if(this.refeicao === null){
      alert("Campo de vale refeição deve ser preenchido");
      return;
    }

    if(this.transporte === null){
      alert("Campo de vale transporte deve ser preenchido");
      return;
    }

    if(this.saude === null){
      alert("Campo de valor do plano de saúde deve ser preenchido");
      return;
    }

    this.colaboradores[this.indiceParaEditar] = this.nome;
    this.dataNascimento[this.indiceParaEditar] = this.nascimento;
    this.valorHora[this.indiceParaEditar] = this.hora;
    this.quantidadeHoras[this.indiceParaEditar] = this.quantidade;
    this.valeRefeicao[this.indiceParaEditar] = this.refeicao;
    this.valeTransporte[this.indiceParaEditar] = this.transporte;
    this.planoSaude[this.indiceParaEditar] = this.saude;

    alert("Colaborador alterado com sucesso");

    this.indiceParaEditar = -1;
  }

  apagar(nomeColaborador: string): void {
    let indiceNomeColaborador = this.colaboradores.indexOf(nomeColaborador)

    this.colaboradores.splice(indiceNomeColaborador, 1);
    this.dataNascimento.splice(indiceNomeColaborador, 1);
    this.valorHora.splice(indiceNomeColaborador, 1);
    this.quantidadeHoras.splice(indiceNomeColaborador, 1);
    this.valeRefeicao.splice(indiceNomeColaborador, 1);
    this.valeTransporte.splice(indiceNomeColaborador, 1);
    this.planoSaude.splice(indiceNomeColaborador, 1);
  }

  preencherCampoParaEditar(nomeColaborador: string, nascimentoColaborador: string, valorHoraColaborador: number, quantidadeHorasColaborador: number, valeRefeicaoColaborador: number, valeTransporteColaborador: number, planoSaudeColaborador: number): void {
    this.indiceParaEditar = this.colaboradores.indexOf(nomeColaborador);

    this.nome = nomeColaborador;
    this.nascimento = nascimentoColaborador;
    this.hora = valorHoraColaborador;
    this.quantidade = quantidadeHorasColaborador;
    this.refeicao = valeRefeicaoColaborador;
    this.transporte = valeTransporteColaborador;
    this.saude = planoSaudeColaborador;
  }

  
  calcularSalarioBruto(index: number): number {
    return (
      this.valorHora[index] * this.quantidadeHoras[index] +
      this.valeRefeicao[index] +
      this.valeTransporte[index] 
    );
  }
}
