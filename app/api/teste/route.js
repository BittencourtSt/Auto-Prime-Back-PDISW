import { NextResponse } from 'next/server';
import { executeQuery } from '../../../lib/db'; 

export async function GET() {
  try {
    await executeQuery('SELECT 1 as is_connected'); 

    return NextResponse.json({ 
      status: 'OK', 
      message: 'Backend AutoPrime e Conexão MSSQL estão funcionais.' 
    }, { 
      status: 200 
    });
    
  } catch (error) {
    console.error('Erro no endpoint /teste (Conexão MSSQL):', error);
    return NextResponse.json({ 
      status: 'ERROR', 
      message: 'Falha na conexão com o MSSQL Server.', 
      details: error.message 
    }, { 
      status: 500 
    });
  }
}