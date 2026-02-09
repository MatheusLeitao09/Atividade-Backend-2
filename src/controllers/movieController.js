import * as model from '../models/movieModel.js';

// Genêros permitidos

const generosPermitidos = ['Ficção Científica', 'Crime', 'Ação', 'Drama', 'Terror', 'Animação', 'Guerra', 'Comédia'];
export const getAll = async (req, res) => {
    try {
        const movies = await model.findAll(req.query);

        if (!movies || movies.length === 0) {
            return res.status(200).json({
                message: 'Nenhum movie encontrado.',
            });
        }
        res.json(movies);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar movies' });
    }
};

export const create = async (req, res) => {
    try {
        const { title, description, duration, genre, rating } = req.body;

        // Regra de negócio 1
        if (!title || title.length < 3)
            return res.status(400).json({ error: 'Título deve ter pelo menos 3 letras' });

        // Regra de negócio 2
        if (!description || description.length < 10) {
            return res.status(400).json({ error: 'Descrição deve ter pelo menos 10 letras' });
        }

        // Regra de negócio 4
        if (!duration || duration <= 0 || duration > 300) {
            return res.status(400).json({ error: 'Duração deve ser entre 1 e 300' });
        }

        //Regra de negócio 5
        if (!generosPermitidos.includes(genre)) {
            return res.status(400).json({ error: 'Genêro inválido' });
        }

        //Regra de negócio 6
        if (rating < 0 || rating > 10) {
            return res.status(400).json({ error: 'Nota deve ser entra 0 a 10' });
        }

        // A duração mínima permitida para um filme é de 30 minutos.

        if (duration < 30) return res.status(400).json({ error: 'A duração mínima é 30min' });

        // Filmes do gênero Terror não podem possuir nota superior a 8.

        if (genre === 'Terror' && rating > 8) {
            return res.status(400).json({ error: 'Filmes de terror não podem ter nota maior que 8.' });
        }

        // Ver se o filme ja existe
        const jaExiste = await model.findByTitle(title);
        if (jaExiste) {
            return res.status(400).json({ error: 'Este filme já ta cadastrado' });
        }
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do movie!',
            });
        }

        const novoFilme = await model.create({
            title,
            description,
            duration: parseInt(duration),
            genre,
            rating: parseFloat(rating),
            available: true,
        });

        res.status(201).json({
            message: 'Movie cadastrado com sucesso!',
            data: novoFilme,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o movie.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'movie não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar movie' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const filme = await model.update(parseInt(id), req.body);

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do movie!',
            });
        }
        if (!filme) return res.status(404).json({error: 'Filme não encontrado'})

        if (filme.available === false) {
            return res.status(403).json({error: 'Filmes que não existem não podem ser alterado'});

        }
        const atualizado = await model.update(id, req.body);
        res.json({
            message: `O movie "${atualizado.title}" foi atualizado com sucesso!`,
            data: atualizado
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar movie' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'movie não encontrado para deletar.' });
        }

        // Regra de negócio 9
        if (exists.rating >= 9) {
            return res.status(403).json({error: 'Probido deletar filmes com nota 9 ou superior'})
        }

        await model.remove(id);
        res.json({
            message: `O movie "${exists.title}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar filme' });
    }
};
