// Quebrando Ciclo - API de Progresso e Check Diário
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/progress - Buscar progresso do usuário
export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const progress = await db.userProgress.findUnique({
      where: { userId },
    });
    
    const stats = await db.userStats.findUnique({
      where: { userId },
    });
    
    // Buscar check de hoje
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dailyCheck = await db.dailyCheck.findFirst({
      where: {
        userId,
        date: {
          gte: today,
        },
      },
    });
    
    return NextResponse.json({ 
      progress, 
      stats,
      dailyCheck 
    });
  } catch (error) {
    console.error('Error fetching progress:', error);
    return NextResponse.json({ error: 'Erro ao buscar progresso' }, { status: 500 });
  }
}

// PUT /api/progress - Atualizar progresso
export async function PUT(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const body = await request.json();
    const { 
      currentPhase,
      phase1Progress,
      phase1Completed,
      phase2Progress,
      phase2Completed,
      phase3Progress,
      phase3Completed,
      phase4Progress,
      phase4Completed,
      phase5Progress,
      phase5Completed,
    } = body;
    
    const progress = await db.userProgress.update({
      where: { userId },
      data: {
        currentPhase,
        phase1Progress,
        phase1Completed,
        phase2Progress,
        phase2Completed,
        phase3Progress,
        phase3Completed,
        phase4Progress,
        phase4Completed,
        phase5Progress,
        phase5Completed,
      },
    });
    
    return NextResponse.json({ progress });
  } catch (error) {
    console.error('Error updating progress:', error);
    return NextResponse.json({ error: 'Erro ao atualizar progresso' }, { status: 500 });
  }
}

// POST /api/progress/check - Registrar check diário
export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    
    const body = await request.json();
    const { 
      waterGlasses,
      waterCompleted,
      mealBreakfast,
      mealLunch,
      mealSnack,
      mealDinner,
      mealCeia,
      contentRead,
      exerciseDone,
    } = body;
    
    // Calcular XP ganho
    let xpEarned = 0;
    if (waterCompleted) xpEarned += 10;
    if (mealBreakfast) xpEarned += 5;
    if (mealLunch) xpEarned += 5;
    if (mealSnack) xpEarned += 5;
    if (mealDinner) xpEarned += 5;
    if (contentRead) xpEarned += 10;
    if (exerciseDone) xpEarned += 15;
    
    // Criar ou atualizar check de hoje
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dailyCheck = await db.dailyCheck.upsert({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
      create: {
        userId,
        date: today,
        waterGlasses,
        waterCompleted,
        mealBreakfast,
        mealLunch,
        mealSnack,
        mealDinner,
        mealCeia,
        contentRead,
        exerciseDone,
        xpEarned,
      },
      update: {
        waterGlasses,
        waterCompleted,
        mealBreakfast,
        mealLunch,
        mealSnack,
        mealDinner,
        mealCeia,
        contentRead,
        exerciseDone,
        xpEarned,
      },
    });
    
    // Atualizar stats do usuário
    const currentStats = await db.userStats.findUnique({ where: { userId } });
    const lastActiveDate = currentStats?.lastActiveDate;
    
    let newStreak = currentStats?.currentStreak || 0;
    
    if (lastActiveDate) {
      const lastDate = new Date(lastActiveDate);
      lastDate.setHours(0, 0, 0, 0);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastDate.getTime() === yesterday.getTime()) {
        newStreak += 1;
      } else if (lastDate.getTime() !== today.getTime()) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }
    
    await db.userStats.update({
      where: { userId },
      data: {
        totalXP: { increment: xpEarned },
        currentStreak: newStreak,
        longestStreak: Math.max(currentStats?.longestStreak || 0, newStreak),
        lastActiveDate: today,
        totalDaysActive: { increment: 1 },
        totalWaterGlasses: { increment: waterGlasses },
        totalMealsFollowed: { 
          increment: [mealBreakfast, mealLunch, mealSnack, mealDinner, mealCeia]
            .filter(Boolean).length 
        },
      },
    });
    
    return NextResponse.json({ dailyCheck, xpEarned });
  } catch (error) {
    console.error('Error creating daily check:', error);
    return NextResponse.json({ error: 'Erro ao registrar check' }, { status: 500 });
  }
}
