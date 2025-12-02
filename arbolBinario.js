class Nodo {
  constructor(numero){
    this.numero = numero;
    this.hizq = null;
    this.hder = null;
  }
}

class ArbolBinario {
  constructor(){
    this.raiz = null;
  }
  
  agregar(nuevo){
    if (this.raiz == null)
      this.raiz = nuevo;
    else
      this._recAgregar(this.raiz, nuevo);
    }
  _recAgregar(raizx, nuevo) {
    if(nuevo.numero < raizx.numero) {
        if(raizx.hizq == null) {
            raizx.hizq = nuevo;
        } else {
            this._recAgregar(raizx.hizq, nuevo);
        }
    } else if(nuevo.numero > raizx.numero){
        if(raizx.hder == null) {
            raizx.hder = nuevo;
        } else {
            this._recAgregar(raizx.hder, nuevo);
        }
    }
  }

  buscar(num) {
    if(this.raiz == null) {
      return 'No se encontró';
    }
    if(this.raiz.numero == num) {
      return this.raiz;
    } else {
      return this._recBuscar(num, this.raiz);
    }
  }
  _recBuscar(num, nodox) {
    if(nodox == null) {
      return 'No se encontró';
    }
    if(num < nodox.numero) {
      if(nodox.hizq && nodox.hizq.numero == num) {
        return nodox.hizq;
      } else {
        return this._recBuscar(num, nodox.hizq);
      }
    } else if(num > nodox.numero){
      if(nodox.hder && nodox.hder.numero == num) {
        return nodox.hder;
      } else {
        return this._recBuscar(num, nodox.hder);
      }
    }
    return 'No se encontró';
  }

  inOrder() {
    if(this.raiz == null) {
      return '';
    } else {
      return this._inOrderRec(this.raiz);
    }
  }
  _inOrderRec(nodox) {
    let info = '';
    if(nodox.hizq != null) {
      info += this._inOrderRec(nodox.hizq);
    }
    info += nodox.numero + ' ';
    if(nodox.hder != null) {
      info += this._inOrderRec(nodox.hder);
    }
    return info;
  }

  preOrder() {
    if(this.raiz == null) {
      return '';
    } else {
      return this._preOrderRec(this.raiz);
    }
  }
  _preOrderRec(nodox) {
    let info = '';
    info += nodox.numero + ' ';
    if(nodox.hizq != null) {
      info += this._preOrderRec(nodox.hizq);
    }
    if(nodox.hder != null) {
      info += this._preOrderRec(nodox.hder);
    }
    return info;
  }

  postOrder() {
     if(this.raiz == null) {
      return '';
    } else {
      return this._postOrderRec(this.raiz);
    }
  }
  _postOrderRec(nodox) {
    let info = '';
    if(nodox.hizq != null) {
      info += this._postOrderRec(nodox.hizq);
    }
    if(nodox.hder != null) {
      info += this._postOrderRec(nodox.hder);
    }
    info += nodox.numero + ' ';
    return info;
  }
}


let a = new ArbolBinario();
let n = new Nodo(40);
let n1 = new Nodo(50);
let n2 = new Nodo(10);
let n3 = new Nodo(5);
let n4 = new Nodo(8);
let n5 = new Nodo(12);
let n6 = new Nodo(20);
let n7 = new Nodo(45);
let n8 = new Nodo(47);
let n9 = new Nodo(42);
let n10 = new Nodo(70);
let n11 = new Nodo(72);
let n12 = new Nodo(25);
let n13 = new Nodo(30);
let n14 = new Nodo(22);
let n15 = new Nodo(1);
let n16 = new Nodo(3);
let n17 = new Nodo(65);
let n18 = new Nodo(68);
a.agregar(n);
a.agregar(n1);
a.agregar(n2);
a.agregar(n3);
a.agregar(n4);
a.agregar(n5);
a.agregar(n6);
a.agregar(n7);
a.agregar(n8);
a.agregar(n9);
a.agregar(n10);
a.agregar(n11);
a.agregar(n12);
a.agregar(n13);
a.agregar(n14);
a.agregar(n15);
a.agregar(n16);
a.agregar(n17);
a.agregar(n18);
console.log(a.buscar(22));
console.log(a.inOrder());
console.log(a.preOrder());
console.log(a.postOrder());
   

    
    