import { NextResponse } from 'next/server';
import { executeQuery } from '../../../lib/db'; 

export async function POST(request) {
  try {
    const data = await request.json();
    const { modelo, preco } = data; 

    if (!modelo || preco === undefined) {
      return NextResponse.json({ error: 'Modelo ou preço não fornecido para atualização.' }, { status: 400 });
    }

    const query = `
      UPDATE carro 
      SET preco = @novoPreco 
      WHERE modelo = @modelo
    `;

    const params = {
      novoPreco: parseFloat(preco),
      modelo: modelo
    };

    const result = await executeQuery(query, params);
    
    return new NextResponse(null, { status: 200 }); 

  } catch (error) {
    console.error('Erro ao atualizar carro (MSSQL):', error);
    return NextResponse.json({ error: 'Falha interna ao atualizar carro.' }, { status: 500 });
  }
}