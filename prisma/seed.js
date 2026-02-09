import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.movie.createMany({
        data: [
            {
                title: 'Interstellar',
                description: 'Exploração espacial e tempo',
                duration: 169,
                genre: 'Ficção Científica',
                rating: 8.7,
                available: true,
            },
            {
                title: 'O Poderoso Chefão',
                description: 'Drama sobre a máfia italiana',
                duration: 175,
                genre: 'Crime',
                rating: 9.2,
                available: true,
            },
            {
                title: 'Matrix',
                description: 'A realidade é uma simulação',
                duration: 136,
                genre: 'Ação',
                rating: 8.7,
                available: true,
            },
            {
                title: 'Parasita',
                description: 'Invasão de classe social',
                duration: 132,
                genre: 'Drama',
                rating: 8.5,
                available: false,
            },
            {
                title: 'O Iluminado',
                description: 'Terror num hotel isolado',
                duration: 146,
                genre: 'Terror',
                rating: 8.4,
                available: true,
            },
            {
                title: 'Toy Story',
                description: 'Brinquedos que ganham vida',
                duration: 81,
                genre: 'Animação',
                rating: 8.3,
                available: true,
            },
            {
                title: 'Dunkirk',
                description: 'Evacuação na 2ª Guerra Mundial',
                duration: 106,
                genre: 'Guerra',
                rating: 7.8,
                available: true,
            },
            {
                title: 'Superbad',
                description: 'Comédia adolescente clássica',
                duration: 113,
                genre: 'Comédia',
                rating: 7.6,
                available: false,
            },
            {
                title: 'Blade Runner 2049',
                description: 'Sequência visualmente incrível',
                duration: 164,
                genre: 'Ficção Científica',
                rating: 8.0,
                available: true,
            },
            {
                title: 'Coringa',
                description: 'A origem do vilão de Gotham',
                duration: 122,
                genre: 'Drama',
                rating: 8.4,
                available: true,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
