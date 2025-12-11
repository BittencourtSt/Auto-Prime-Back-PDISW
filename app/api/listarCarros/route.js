import { NextResponse } from 'next/server';
import { executeQuery } from '../../../lib/db'; 

export async function POST() {
  try {
    const query = 'SELECT modelo, preco FROM carro';
    
    const rows = await executeQuery(query); 

    const listaCarros = rows.map(carro => ({
        modelo: carro.modelo,
        preco: parseFloat(carro.preco) 
    }));

    return NextResponse.json(listaCarros, { status: 200 });

  } catch (error) {
    console.error('Erro de banco de dados em listarCarros:', error);
    return NextResponse.json({ error: 'Falha ao listar carros do BD' }, { status: 500 });
  }
}