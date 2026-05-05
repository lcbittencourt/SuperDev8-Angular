import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produtos',
  imports: [FormsModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  produtos: string[] = ["Café", "Leite", "Açucar"]
  quantidades: string[] = ["100", "074", "069"]
  valores: string[] = ["28,90", "3,64", "2,95"]

  produto: string = "";
  quantidade: string = "";
  valor: string = "";
  indiceParaEditar: number = -1;
  
  salvar(): void{
    if (this.indiceParaEditar === -1) {
      this.cadastrar()
    }else {
      this.editar();
    }

    this.produto = "";
    this.quantidade = "";
    this.valor = "";
  }
  cadastrar(): void{
    this.produtos.push(this.produto);
    this.quantidades.push(this.quantidade);
    this.valores.push(this.valor);

    alert("Produto cadastrado com Sucesso");
  }
  editar(): void{
    this.produtos[this.indiceParaEditar] = this.produto;
    this.quantidades[this.indiceParaEditar] = this.quantidade;
    this.valores[this.indiceParaEditar] = this.valor

    alert("Produto alterado com sucesso");

    this.indiceParaEditar = -1;
  }
  apagar(nomeProduto: string): void{
    let indiceNomeProduto = this.produtos.indexOf(nomeProduto)

    this.produtos.splice(indiceNomeProduto, 1);
    this.quantidades.splice(indiceNomeProduto, 1);
    this.valores.splice(indiceNomeProduto, 1)
  }
  preencherCampoParaEditar(nomeProduto: string, quantidadeProduto: string, valorProduto: string): void{
    this.indiceParaEditar = this.produtos.indexOf(nomeProduto);

    this.produto = nomeProduto;
    this.quantidade = quantidadeProduto;
    this.valor = valorProduto;
  }
}
