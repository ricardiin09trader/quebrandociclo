// Quebrando Ciclo - API de Favoritos
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/favorites - Listar favoritos do usuário
export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const favorites = await db.favorite.findMany({
      where: { userId },
      include: {
        recipe: true,
        juice: true,
      },
    });
    
    return NextResponse.json({ favorites });
  } catch (error) {
    console.error('Error fetching favorites:', error);
    return NextResponse.json({ error: 'Erro ao buscar favoritos' }, { status: 500 });
  }
}

// POST /api/favorites - Adicionar favorito
export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const body = await request.json();
    const { recipeId, juiceId } = body;
    
    if (!recipeId && !juiceId) {
      return NextResponse.json({ error: 'Informe uma receita ou suco' }, { status: 400 });
    }
    
    // Verificar se já existe
    const existing = await db.favorite.findFirst({
      where: {
        userId,
        recipeId: recipeId || undefined,
        juiceId: juiceId || undefined,
      },
    });
    
    if (existing) {
      return NextResponse.json({ error: 'Já está nos favoritos' }, { status: 400 });
    }
    
    const favorite = await db.favorite.create({
      data: {
        userId,
        recipeId: recipeId || null,
        juiceId: juiceId || null,
      },
    });
    
    // Incrementar contador
    if (recipeId) {
      await db.recipe.update({
        where: { id: recipeId },
        data: { timesFavorited: { increment: 1 } },
      });
    }
    if (juiceId) {
      await db.juice.update({
        where: { id: juiceId },
        data: { timesFavorited: { increment: 1 } },
      });
    }
    
    return NextResponse.json({ favorite }, { status: 201 });
  } catch (error) {
    console.error('Error adding favorite:', error);
    return NextResponse.json({ error: 'Erro ao adicionar favorito' }, { status: 500 });
  }
}

// DELETE /api/favorites - Remover favorito
export async function DELETE(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const { searchParams } = new URL(request.url);
    const recipeId = searchParams.get('recipeId');
    const juiceId = searchParams.get('juiceId');
    
    const favorite = await db.favorite.findFirst({
      where: {
        userId,
        recipeId: recipeId || undefined,
        juiceId: juiceId || undefined,
      },
    });
    
    if (!favorite) {
      return NextResponse.json({ error: 'Favorito não encontrado' }, { status: 404 });
    }
    
    await db.favorite.delete({
      where: { id: favorite.id },
    });
    
    // Decrementar contador
    if (recipeId) {
      await db.recipe.update({
        where: { id: recipeId },
        data: { timesFavorited: { decrement: 1 } },
      });
    }
    if (juiceId) {
      await db.juice.update({
        where: { id: juiceId },
        data: { timesFavorited: { decrement: 1 } },
      });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error removing favorite:', error);
    return NextResponse.json({ error: 'Erro ao remover favorito' }, { status: 500 });
  }
}
