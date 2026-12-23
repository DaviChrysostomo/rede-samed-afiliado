const networkDirectory = 'https://clientes.redesamed.com.br/telemedicina/consultas/publico';
const examDirectory = 'https://clientes.redesamed.com.br/telemedicina/exames/publico';

const benefits = [
  ['Cobertura_Nacional_e_Carencia_Zero', 'Cobertura nacional e carência zero', 'Consulte a rede na sua cidade e use os serviços disponíveis após a ativação.'],
  ['Telemedicina_24h_e_Especialistas', 'Telemedicina 24h e especialistas', 'Plantão médico online e atendimento agendado com especialidades.'],
  ['Consultas_e_Exames', 'Consultas e exames', 'Busque prestadores com condições de atendimento pela rede de benefícios.'],
  ['Bem_Estar_e_Vacinas', 'Bem-estar e vacinas', 'Consulte os serviços de prevenção e as condições disponíveis na rede.'],
  ['Cobertura_Odontologica', 'Cobertura odontológica', 'Confira os procedimentos e os prestadores odontológicos disponíveis.'],
  ['Reembolso_de_Internacao', 'Reembolso de internação', 'Benefício do Plus sujeito às regras, limites e documentos previstos na contratação.'],
  ['Checkup_Anual_Completo', 'Check-up anual completo', 'Benefício do Plus conforme a relação de exames e as condições contratadas.'],
  ['Seguro_de_Vida_e_Funeral', 'Seguro de vida e assistência funeral', 'Benefícios do Plus sujeitos às condições e limites aplicáveis.'],
  ['Descontos_em_Farmacias', 'Descontos em farmácias', 'Consulte os estabelecimentos participantes e os medicamentos elegíveis.']
];

const specialty = ['Clínica geral','Cardiologia','Dermatologia','Ginecologia','Pediatria','Psicologia'];
const planRows = [
  ['Carência zero e rede nacional','Inclusas','Inclusas'],
  ['Plantão online e 27 especialidades agendadas','Inclusos','Inclusos'],
  ['Psicologia, psiquiatria e nutrição','Conforme agendamento','Conforme agendamento'],
  ['Consultas e exames presenciais','Com coparticipação','Com coparticipação'],
  ['Atendimento odontológico','Conforme condições','Conforme condições'],
  ['Bem-estar e vacinas','Consulte disponibilidade','Consulte disponibilidade'],
  ['Descontos em farmácias','Em estabelecimentos participantes','Em estabelecimentos participantes'],
  ['Reembolso de internação','—','Conforme contrato'],
  ['Check-up anual','—','Incluso'],
  ['Seguro de vida','—','Conforme contrato'],
  ['Assistência funeral','—','Conforme contrato']
];
const homeFaq = [
  ['Como funciona o atendimento com psicólogo?','O atendimento psicológico é agendado e depende da modalidade e da disponibilidade. Confirme com a Rede Samed o formato, a frequência de sessões, a disponibilidade e se há cobrança por atendimento antes de contratar. O plantão médico 24h é um serviço separado.'],
  ['Quais especialidades médicas posso consultar?','O plantão online é para atendimento médico. Consultas agendadas com especialistas, como cardiologia, dermatologia ou pediatria, dependem da modalidade e da disponibilidade. Consulte as especialidades e as regras de agendamento.'],
  ['Posso fazer consultas e exames presencialmente?','Você pode consultar os prestadores da rede que oferecem o serviço desejado. Consultas e exames presenciais têm coparticipação conforme o procedimento e as condições aplicáveis. Confirme o valor com a unidade antes de marcar.'],
  ['Quanto custa e o que posso pagar à parte?','O Essencial parte de R$ 29,90 por mês, por pessoa. A mensalidade dá acesso aos benefícios da modalidade. A coparticipação é um valor separado, cobrado quando aplicável. Confira o preço vigente e o que está incluído antes de concluir a assinatura.'],
  ['Como encontro hospitais, clínicas e laboratórios?','<a class="text-link" href="'+networkDirectory+'" target="_blank" rel="noopener">Busque hospitais e clínicas</a> ou <a class="text-link" href="'+examDirectory+'" target="_blank" rel="noopener">consulte laboratórios e exames</a>. Confirme com a unidade se ela oferece o procedimento pela sua modalidade e qual o valor. Para internação, consulte separadamente as condições de reembolso do Plus.'],
  ['Quando posso começar a usar? Existe carência?','A oferta anuncia carência zero. O uso começa após a ativação da assinatura, conforme as regras de cada benefício e a disponibilidade de atendimento.'],
  ['Posso incluir filhos, cônjuge ou outros dependentes?','O valor anunciado é por pessoa. Para contratar para familiares ou dependentes, confirme no cadastro como adicionar cada pessoa, quais dados são exigidos e o total da mensalidade.'],
  ['Posso usar em outra cidade?','A rede tem atuação nacional. As unidades e os serviços variam de cidade para cidade. Consulte a rede antes de agendar ou se deslocar.'],
  ['O que muda do Essencial para o Plus?','O Plus acrescenta check-up anual, reembolso de internação, seguro de vida e assistência funeral, conforme as condições contratuais. Compare o que você pretende usar e confirme a oferta vigente.'],
  ['A assinatura é um plano de saúde convencional?','A Rede Samed oferece benefícios por assinatura. A contratação segue suas próprias regras de utilização e não equivale à cobertura de um plano de saúde convencional.'],
  ['Como funciona o cancelamento?','Antes de assinar, confira no contrato o prazo mínimo, como solicitar o cancelamento e se existe cobrança. Se já assinou, consulte as condições da sua modalidade na área do cliente da Rede Samed.'],
  ['Como faço para contratar?','Use o botão de contratação para escolher a modalidade, conferir o valor por pessoa e revisar as condições no checkout da Rede Samed. Você conclui a assinatura e o pagamento nesse mesmo ambiente.']
];
const internationalBenefits = [
  ['Atendimento_Internacional','Atendimento em mais de 12 países','Confira se seu destino é atendido e quais serviços estão disponíveis antes de viajar.'],
  ['Clinica_Online_24h','Clínica online 24h','Acesse o plantão médico pela internet. Especialidades dependem de agendamento.'],
  ['Atendimento_Psicologico','Atendimento psicológico','Consulte os horários e as condições para agendar o atendimento.'],
  ['Reembolso_Internacao','Reembolso de internação','Confira os critérios de elegibilidade, limites e documentos previstos nas condições do serviço.'],
  ['Estetoscopio','Descontos em medicamentos','Consulte os parceiros, os medicamentos elegíveis e as regras locais aplicáveis.'],
  ['Cuidado_e_Protecao','Assistência funeral','Benefício sujeito às coberturas, aos limites e às condições da oferta contratada.']
];
const internationalFaq = [
  ['Em quais países posso usar?','A Rede Samed anuncia atendimento em mais de 12 países. Confirme a lista vigente, a disponibilidade e as regras do seu destino diretamente com a Rede Samed.'],
  ['O plantão online tem horário fixo?','O plantão médico online funciona 24 horas. As consultas com especialistas e o atendimento psicológico seguem suas próprias regras de agendamento.'],
  ['Como funciona o reembolso por internação?','O reembolso depende do contrato, do evento e da documentação. Confira os critérios e limites antes de contratar.'],
  ['Posso contar com os mesmos benefícios em todos os destinos?','A disponibilidade pode variar conforme o local, o plano e o serviço. Revise a oferta internacional e as condições aplicáveis ao destino.']
];
module.exports = { benefits, specialty, planRows, homeFaq, internationalBenefits, internationalFaq, networkDirectory, examDirectory };
