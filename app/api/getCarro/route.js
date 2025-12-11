import { NextResponse } from 'next/server';
import { executeQuery } from '../../../lib/db'; 

export async function POST(request) {
  try {
    const data = await request.json();
    const modelo = data.modelo;

    if (!modelo) {
      return NextResponse.json({ error: 'Modelo não fornecido.' }, { status: 400 });
    }

    const query = 'SELECT TOP 1 preco FROM carro WHERE modelo = @modelo';
    
    const params = {
      modelo: modelo
    };

    const rows = await executeQuery(query, params); 

    if (rows.length > 0) {
      const preco = rows[0].preco;
      return NextResponse.json(parseFloat(preco), { status: 200 }); 
    } else {
      return NextResponse.json({ error: 'Carro não encontrado' }, { status: 404 });
    }
  } catch (error) {
    console.error('Erro ao buscar carro (MSSQL):', error);
    return NextResponse.json({ error: 'Falha interna ao buscar carro.' }, { status: 500 });
  }
}