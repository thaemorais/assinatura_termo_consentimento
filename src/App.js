import React, { useState, useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './index.css';

function App() {
  const [nomeResponsavel, setNomeResponsavel] = useState('');
  const [nomeCrianca, setNomeCrianca] = useState('');
  const [idadeCrianca, setIdadeCrianca] = useState('');
  const [parentesco, setParentesco] = useState('');
  const [assinatura, setAssinatura] = useState(null);
  const [dataAssinatura, setDataAssinatura] = useState('');
  const [termoAssinado, setTermoAssinado] = useState(false);
  const [carregandoPDF, setCarregandoPDF] = useState(false);
  
  const sigCanvas = useRef({});
  const termoRef = useRef();

  const limparAssinatura = () => {
    sigCanvas.current.clear();
  };

  const salvarAssinatura = () => {
    if (sigCanvas.current.isEmpty()) {
      alert('Por favor, faça sua assinatura antes de salvar.');
      return;
    }

    if (!nomeResponsavel || !nomeCrianca || !idadeCrianca || !parentesco) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const assinaturaData = sigCanvas.current.toDataURL();
    const agora = new Date();
    const dataFormatada = agora.toLocaleDateString('pt-BR') + ' às ' + 
                         agora.toLocaleTimeString('pt-BR');

    setAssinatura(assinaturaData);
    setDataAssinatura(dataFormatada);
    setTermoAssinado(true);
  };

  const gerarPDF = async () => {
    setCarregandoPDF(true);
    
    try {
      // Criar um elemento temporário com o termo completo
      const elemento = document.createElement('div');
      elemento.innerHTML = `
        <div style="padding: 20px; font-family: Arial, sans-serif; max-width: 800px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2c3e50; margin-bottom: 10px;">TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO</h1>
            <p style="color: #7f8c8d;">Pesquisa sobre Desenvolvimento Infantil</p>
          </div>
          
          <div style="margin-bottom: 20px; text-align: justify; line-height: 1.6;">
            <h2 style="color: #2c3e50; margin-bottom: 15px;">Informações sobre a Pesquisa</h2>
            <p style="margin-bottom: 12px;">
              Prezado(a) responsável, você está sendo convidado(a) a autorizar a participação de seu/sua filho(a) 
              em uma pesquisa científica sobre desenvolvimento infantil e bem-estar.
            </p>
            <p style="margin-bottom: 12px;">
              <strong>Objetivo:</strong> Esta pesquisa tem como objetivo avaliar aspectos sociodemográficos e 
              indicadores de desenvolvimento, comportamento e bem-estar emocional em crianças e adolescentes.
            </p>
            <p style="margin-bottom: 12px;">
              <strong>Procedimentos:</strong> A participação consiste no preenchimento de questionários sobre:
            </p>
            <ul style="margin: 15px 0; padding-left: 25px;">
              <li style="margin-bottom: 8px;"><strong>Questionário Sociodemográfico:</strong> Informações básicas sobre família e contexto social</li>
              <li style="margin-bottom: 8px;"><strong>CRAFFT:</strong> Rastreamento de uso de substâncias em adolescentes</li>
              <li style="margin-bottom: 8px;"><strong>PHQ-9:</strong> Avaliação de sintomas depressivos</li>
              <li style="margin-bottom: 8px;"><strong>SNAP-IV:</strong> Avaliação de sintomas de TDAH</li>
              <li style="margin-bottom: 8px;"><strong>PSC-17:</strong> Rastreamento de problemas psicossociais</li>
            </ul>
            <p style="margin-bottom: 12px;">
              <strong>Riscos e Benefícios:</strong> A pesquisa apresenta riscos mínimos. Os benefícios incluem 
              contribuir para o conhecimento científico sobre desenvolvimento infantil.
            </p>
            <p style="margin-bottom: 12px;">
              <strong>Confidencialidade:</strong> Todas as informações serão mantidas em sigilo absoluto. 
              Os dados serão utilizados exclusivamente para fins científicos.
            </p>
            <p style="margin-bottom: 12px;">
              <strong>Participação Voluntária:</strong> A participação é completamente voluntária e pode ser 
              interrompida a qualquer momento sem qualquer prejuízo.
            </p>
          </div>

          <div style="margin: 30px 0; padding: 20px; border: 2px solid #3498db; border-radius: 8px;">
            <h3 style="color: #2c3e50; margin-bottom: 15px;">Dados do Responsável e da Criança</h3>
            <p><strong>Nome do Responsável:</strong> ${nomeResponsavel}</p>
            <p><strong>Nome da Criança:</strong> ${nomeCrianca}</p>
            <p><strong>Idade da Criança:</strong> ${idadeCrianca} anos</p>
            <p><strong>Parentesco:</strong> ${parentesco}</p>
          </div>

          <div style="margin: 30px 0;">
            <h3 style="color: #2c3e50; margin-bottom: 15px;">Consentimento</h3>
            <p style="margin-bottom: 15px;">
              Declaro que li e compreendi todas as informações acima. Concordo voluntariamente com a 
              participação de meu/minha filho(a) nesta pesquisa e autorizo o uso dos dados coletados 
              para fins científicos.
            </p>
            
            <div style="margin-top: 40px; display: flex; justify-content: space-between; align-items: flex-end;">
              <div style="text-align: center; flex: 1;">
                <div style="margin-bottom: 10px;">
                  <img src="${assinatura}" style="max-width: 200px; border: 1px solid #ddd;" alt="Assinatura" />
                </div>
                <div style="border-top: 1px solid #000; padding-top: 5px;">
                  <strong>${nomeResponsavel}</strong><br/>
                  Responsável Legal
                </div>
              </div>
              <div style="text-align: center; margin-left: 50px;">
                <strong>Data: ${dataAssinatura}</strong>
              </div>
            </div>
          </div>
        </div>
      `;
      
      // Adicionar temporariamente ao DOM
      elemento.style.position = 'absolute';
      elemento.style.left = '-9999px';
      elemento.style.top = '0';
      document.body.appendChild(elemento);

      // Converter para canvas
      const canvas = await html2canvas(elemento, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });

      // Remover elemento temporário
      document.body.removeChild(elemento);

      // Criar PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`termo-consentimento-${nomeCrianca.replace(/\s+/g, '-')}-${new Date().getTime()}.pdf`);
      
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Tente novamente.');
    } finally {
      setCarregandoPDF(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO</h1>
        <p>Pesquisa sobre Desenvolvimento Infantil</p>
      </div>

      <div className="termo-consentimento" ref={termoRef}>
        <h2>Informações sobre a Pesquisa</h2>
        <p>
          Prezado(a) responsável, você está sendo convidado(a) a autorizar a participação de seu/sua filho(a) 
          em uma pesquisa científica sobre desenvolvimento infantil e bem-estar.
        </p>
        
        <p>
          <strong>Objetivo:</strong> Esta pesquisa tem como objetivo avaliar aspectos sociodemográficos e 
          indicadores de desenvolvimento, comportamento e bem-estar emocional em crianças e adolescentes.
        </p>

        <p>
          <strong>Procedimentos:</strong> A participação consiste no preenchimento de questionários sobre:
        </p>

        <div className="formularios-lista">
          <ul>
            <li><strong>Questionário Sociodemográfico:</strong> Informações básicas sobre família e contexto social</li>
            <li><strong>CRAFFT:</strong> Rastreamento de uso de substâncias em adolescentes</li>
            <li><strong>PHQ-9:</strong> Avaliação de sintomas depressivos</li>
            <li><strong>SNAP-IV:</strong> Avaliação de sintomas de TDAH</li>
            <li><strong>PSC-17:</strong> Rastreamento de problemas psicossociais</li>
          </ul>
        </div>

        <p>
          <strong>Riscos e Benefícios:</strong> A pesquisa apresenta riscos mínimos. Os benefícios incluem 
          contribuir para o conhecimento científico sobre desenvolvimento infantil.
        </p>

        <p>
          <strong>Confidencialidade:</strong> Todas as informações serão mantidas em sigilo absoluto. 
          Os dados serão utilizados exclusivamente para fins científicos.
        </p>

        <p>
          <strong>Participação Voluntária:</strong> A participação é completamente voluntária e pode ser 
          interrompida a qualquer momento sem qualquer prejuízo.
        </p>
      </div>

      {!termoAssinado ? (
        <div className="assinatura-secao">
          <h3>Dados do Responsável e da Criança</h3>
          
          <div className="campos-responsavel">
            <div className="campo-grupo">
              <label>Nome do Responsável Legal *</label>
              <input
                type="text"
                value={nomeResponsavel}
                onChange={(e) => setNomeResponsavel(e.target.value)}
                placeholder="Digite seu nome completo"
                required
              />
            </div>

            <div className="campo-grupo">
              <label>Nome da Criança/Adolescente *</label>
              <input
                type="text"
                value={nomeCrianca}
                onChange={(e) => setNomeCrianca(e.target.value)}
                placeholder="Digite o nome da criança"
                required
              />
            </div>

            <div className="campo-grupo">
              <label>Idade da Criança/Adolescente *</label>
              <input
                type="number"
                value={idadeCrianca}
                onChange={(e) => setIdadeCrianca(e.target.value)}
                placeholder="Digite a idade"
                min="0"
                max="18"
                required
              />
            </div>

            <div className="campo-grupo">
              <label>Parentesco *</label>
              <input
                type="text"
                value={parentesco}
                onChange={(e) => setParentesco(e.target.value)}
                placeholder="Ex: Pai, Mãe, Avô, Tutor legal"
                required
              />
            </div>
          </div>

          <h3>Assinatura Digital</h3>
          <p style={{marginBottom: '15px', color: '#555'}}>
            Assine no campo abaixo com o dedo ou mouse para concordar com os termos:
          </p>
          
          <SignatureCanvas
            ref={sigCanvas}
            canvasProps={{
              className: 'assinatura-canvas'
            }}
          />

          <div className="botoes-container">
            <button className="btn btn-secondary" onClick={limparAssinatura}>
              Limpar Assinatura
            </button>
            <button className="btn btn-primary" onClick={salvarAssinatura}>
              Salvar e Concordar
            </button>
          </div>
        </div>
      ) : (
        <div className="termo-assinado">
          <h3>✅ Termo Assinado com Sucesso!</h3>
          
          <div className="assinatura-info">
            <div>
              <p><strong>Responsável:</strong> {nomeResponsavel}</p>
              <p><strong>Criança:</strong> {nomeCrianca} ({idadeCrianca} anos)</p>
              <p><strong>Parentesco:</strong> {parentesco}</p>
            </div>
            <div className="data-assinatura">
              {dataAssinatura}
            </div>
          </div>

          <div style={{textAlign: 'center', marginBottom: '15px'}}>
            <img src={assinatura} alt="Assinatura" className="assinatura-preview" />
          </div>

          <div className="botoes-container">
            <button 
              className="btn btn-success" 
              onClick={gerarPDF}
              disabled={carregandoPDF}
            >
              {carregandoPDF ? 'Gerando PDF...' : '📄 Baixar PDF do Termo'}
            </button>
          </div>
        </div>
      )}

      <div style={{marginTop: '40px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px'}}>
        <p style={{fontSize: '0.85rem', color: '#6c757d', textAlign: 'center'}}>
          Este termo de consentimento é válido e pode ser usado como documento oficial para a pesquisa. 
          Recomendamos que você salve uma cópia do PDF para seus registros.
        </p>
      </div>
    </div>
  );
}

export default App;