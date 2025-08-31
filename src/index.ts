import { ListaDeTarefas } from './ListaDeTarefas';

const minhaLista = new ListaDeTarefas();

minhaLista.adicionarTarefa("Estudar TypeScript");
minhaLista.adicionarTarefa("Fazer o desafio da aula");
minhaLista.adicionarTarefa("Preparar o jantar");

minhaLista.listarTarefas();

minhaLista.marcarTarefaComoConcluida(2);

minhaLista.listarTarefas();
