import { NextResponse } from 'next/server';
import { executeQuery } from '../../../lib/db'; 

export async function POST(request) {
  try {
    const data = await request.json();
    const { modelo, preco } = data; 

    if (!modelo || preco === undefined) {
      return NextResponse.json({ error: 'Dados incompletos: modelo e preço são obrigatórios.' }, { status: 400 });
    }

    const query = `
      INSERT INTO carro (modelo, preco) 
      VALUES (@modelo, @preco)
    `;

    const params = {
      modelo: modelo,
      preco: parseFloat(preco)
    };

    await executeQuery(query, params);
    
    return new NextResponse(null, { status: 200 }); 

  } catch (error) {
    if (error.message && error.message.includes('violation of UNIQUE KEY constraint')) {
        return NextResponse.json({ error: `O carro com o modelo '${data.modelo}' já existe.` }, { status: 409 });
    }
    
    console.error('Erro ao salvar carro (MSSQL):', error);
    return NextResponse.json({ error: 'Falha interna ao salvar carro.' }, { status: 500 });
  }
}