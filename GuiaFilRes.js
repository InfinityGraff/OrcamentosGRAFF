// OPERADORES
FiltRel( null ,{'Valr>=':100,'Valr<':500})                                     // Intervalo de valores
FiltRel('SERV',{Tipo:['Adesivo','Adesiv'],Serv:['Impressão','Print']})         // Vários valores (IN) e (AND) entre Colunas
FiltRel('SERV',{'!Serv':['Adesivo','DTF']})                                    // Excluir valores (NOT IN)
FiltRel('SERV',{Serv:'Adesivo',Tipo:'Transparente'},'or')                      // (OR) entre Colunas
{and:[FiltRel('SERV',{Serv:'Plotagem'}),FiltRel('CLNT',{'Clnt~':'Inspira'})]}  // Combinando com (AND) 2 Bandeijas

/*Status*/
FiltRel('SERV',{'Stts.Cor' :'Roxo'})                               // Apenas Cor
FiltRel('SERV',{'Stts.Stts':'Concluído'})                          // Apenas Status
FiltRel('SERV',{'Stts.Cor' :'Roxo','Stts.Stts':'Concluído'})       // Cor E  Status
FiltRel('SERV',{'Stts.Cor' :'Roxo','Stts.Stts':'Concluído'},'or')  // Cor OU Status
FiltRel('SERV',{'Stts.Cor' :['Roxo','YGrn']})                      // Várias cores
FiltRel('SERV',{'!Stts.Cor':'Roxo'})                               // Excluir uma cor




// {search:'Adesivo'} // Pesquisar em todo lugar:
// {search:'Adesivo',column:'Cmnt'} // Pesquisar em uma coluna específica da tabela principal:
// {relation:'SERV',where:{search:'Adesivo'}} // Pesquisa a partir de SERV, utilizando suas colunas configuradas em BS.Pesq
// {relation:'SERV',where:{search:'Adesivo',column:'Serv'}} // Pesquisar em apenas uma coluna de um relacionamento:


