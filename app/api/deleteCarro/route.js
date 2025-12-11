import { NextResponse } from 'next/server';
import { executeQuery } from '../../../lib/db'; 

export async function POST(request) {
  try {
    const data = await request.json();
    const modelo = data.modelo;

    if (!modelo) {
      return NextResponse.json({ error: 'Modelo não fornecido para exclusão.' }, { status: 400 });
    }

    const query = 'DELETE FROM carro WHERE modelo = @modelo';
    
    const params = {
      modelo: modelo
    };

    const result = await executeQuery(query, params); 
    
    return new NextResponse(null, { status: 200 }); 

  } catch (error) {
    console.error('Erro ao excluir carro (MSSQL):', error);
    return NextResponse.json({ error: 'Falha interna ao excluir carro.' }, { status: 500 });
  }
}