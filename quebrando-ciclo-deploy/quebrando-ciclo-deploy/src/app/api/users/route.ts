// Quebrando Ciclo - API de Usuários
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/users - Buscar usuário atual
export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const user = await db.user.findUnique({
      where: { id: userId },
      include: {
        progress: true,
        stats: true,
      },
    });
    
    if (!user) {
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }
    
    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ error: 'Erro ao buscar usuário' }, { status: 500 });
  }
}

// POST /api/users - Criar novo usuário
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name, weight, height, goalWeight, objective, waterGoal } = body;
    
    // Verificar se usuário já existe
    const existingUser = await db.user.findUnique({
      where: { email },
    });
    
    if (existingUser) {
      return NextResponse.json({ error: 'E-mail já cadastrado' }, { status: 400 });
    }
    
    // Criar usuário com progresso e stats iniciais
    const user = await db.user.create({
      data: {
        email,
        name,
        weight,
        height,
        goalWeight,
        objective,
        waterGoal: waterGoal || 2000,
        progress: {
          create: {},
        },
        stats: {
          create: {},
        },
      },
      include: {
        progress: true,
        stats: true,
      },
    });
    
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Erro ao criar usuário' }, { status: 500 });
  }
}

// PUT /api/users - Atualizar usuário
export async function PUT(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const body = await request.json();
    const { name, weight, height, goalWeight, objective, waterGoal, darkMode } = body;
    
    const user = await db.user.update({
      where: { id: userId },
      data: {
        name,
        weight,
        height,
        goalWeight,
        objective,
        waterGoal,
        darkMode,
      },
    });
    
    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Erro ao atualizar usuário' }, { status: 500 });
  }
}
