import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade do site da Dra. Maria Bernadeth de Sá Freitas, pediatra em Vitória-ES. Conformidade com a LGPD.',
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-stone-50 py-16 px-4"
      aria-labelledby="privacy-title"
    >
      <article className="mx-auto max-w-3xl prose prose-stone lg:prose-lg">
        <h1 id="privacy-title" className="font-serif text-3xl font-bold text-green-900 mb-2">
          Política de Privacidade
        </h1>
        <p className="text-stone-500 text-sm mb-8">
          Última atualização: {new Date().toLocaleDateString('pt-BR', { dateStyle: 'long' })}
        </p>

        <section aria-labelledby="intro-heading">
          <h2 id="intro-heading">1. Apresentação</h2>
          <p>
            Esta Política de Privacidade descreve como o site da{' '}
            <strong>Dra. Maria Bernadeth de Sá Freitas</strong> (CRM-ES 1097 | RQE 9396),
            disponível em{' '}
            <strong>https://A_CONFIRMAR.com.br</strong>, trata as informações dos visitantes, em
            conformidade com a{' '}
            <strong>Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>.
          </p>
        </section>

        <section aria-labelledby="data-heading">
          <h2 id="data-heading">2. Dados Coletados</h2>
          <p>
            Este site é essencialmente informativo e <strong>não coleta dados pessoais</strong>{' '}
            ativamente. Especificamente:
          </p>
          <ul>
            <li>
              <strong>Nenhum formulário de cadastro ou contato</strong> está disponível nesta
              página.
            </li>
            <li>
              <strong>Não utilizamos sistemas de análise</strong> de comportamento de navegação
              (como Google Analytics) que coletem dados pessoais identificáveis.
            </li>
            <li>
              <strong>Cookies técnicos</strong> podem ser utilizados exclusivamente para o
              funcionamento correto do site (veja seção 4).
            </li>
          </ul>
          <p>
            Ao clicar nos botões de ligação ou WhatsApp, você será redirecionado a aplicativos
            externos (telefonia e WhatsApp), cujas políticas de privacidade são independentes
            desta.
          </p>
        </section>

        <section aria-labelledby="purpose-heading">
          <h2 id="purpose-heading">3. Finalidade do Tratamento</h2>
          <p>
            As únicas finalidades do site são informativas: apresentar a médica, seu consultório,
            áreas de atuação, convênios aceitos e facilitar o contato por meios externos (telefone
            e WhatsApp). Não há tratamento automatizado de dados pessoais.
          </p>
        </section>

        <section aria-labelledby="cookies-heading">
          <h2 id="cookies-heading">4. Cookies</h2>
          <h3>4.1 Cookies técnicos necessários</h3>
          <p>
            Podem ser utilizados cookies de sessão estritamente necessários para o funcionamento
            do site, como armazenar sua preferência em relação ao aviso de cookies. Estes cookies
            não rastreiam sua navegação nem coletam dados pessoais.
          </p>
          <h3>4.2 Cookies opcionais / de análise</h3>
          <p>
            Atualmente, este site <strong>não utiliza cookies de análise, publicidade ou
            rastreamento</strong>. Caso isso mude no futuro, esta política será atualizada e
            você será informado por meio do banner de consentimento.
          </p>
          <h3>4.3 Como gerenciar cookies</h3>
          <p>
            Você pode configurar seu navegador para bloquear ou alertar sobre cookies. Note que
            bloquear cookies técnicos pode afetar o funcionamento do site. Consulte as
            configurações de privacidade do seu navegador:
          </p>
          <ul>
            <li>
              <a
                href="https://support.google.com/chrome/answer/95647"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Chrome
              </a>
            </li>
            <li>
              <a
                href="https://support.mozilla.org/pt-BR/kb/cookies-informacoes-sites-armazenam-no-computador"
                target="_blank"
                rel="noopener noreferrer"
              >
                Mozilla Firefox
              </a>
            </li>
            <li>
              <a
                href="https://support.apple.com/pt-br/guide/safari/sfri11471/mac"
                target="_blank"
                rel="noopener noreferrer"
              >
                Safari
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="rights-heading">
          <h2 id="rights-heading">5. Direitos do Titular (LGPD)</h2>
          <p>
            Nos termos da LGPD (Art. 18), você tem os seguintes direitos em relação a eventuais
            dados pessoais tratados:
          </p>
          <ul>
            <li>
              <strong>Confirmação e acesso:</strong> saber se tratamos seus dados e obter cópia.
            </li>
            <li>
              <strong>Correção:</strong> solicitar a correção de dados incompletos ou incorretos.
            </li>
            <li>
              <strong>Anonimização, bloqueio ou eliminação:</strong> de dados desnecessários ou
              tratados em desconformidade com a lei.
            </li>
            <li>
              <strong>Portabilidade:</strong> solicitar a transferência de dados a outro fornecedor.
            </li>
            <li>
              <strong>Revogação do consentimento:</strong> a qualquer momento, quando o tratamento
              for baseado em consentimento.
            </li>
            <li>
              <strong>Oposição:</strong> se discordar de algum tratamento.
            </li>
            <li>
              <strong>Reclamação à ANPD:</strong> direito de reclamar perante a Autoridade Nacional
              de Proteção de Dados (
              <a
                href="https://www.gov.br/anpd"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.gov.br/anpd
              </a>
              ).
            </li>
          </ul>
        </section>

        <section aria-labelledby="base-legal-heading">
          <h2 id="base-legal-heading">6. Base Legal</h2>
          <p>
            O funcionamento deste site, incluindo o uso de cookies técnicos, fundamenta-se no
            <strong> legítimo interesse</strong> (Art. 7º, IX da LGPD) em disponibilizar um site
            funcional e seguro. Não realizamos tratamento com base em consentimento, exceto quando
            expressamente informado.
          </p>
        </section>

        <section aria-labelledby="security-heading">
          <h2 id="security-heading">7. Segurança</h2>
          <p>
            Adotamos medidas técnicas de segurança, incluindo headers HTTP de proteção (CSP,
            X-Frame-Options, Referrer-Policy), HTTPS obrigatório e boas práticas de
            desenvolvimento seguro, para proteger a integridade do site e dos visitantes.
          </p>
        </section>

        <section aria-labelledby="links-heading">
          <h2 id="links-heading">8. Links Externos</h2>
          <p>
            Este site pode conter links para serviços externos, como Google Maps, WhatsApp e
            Doctoralia. Não nos responsabilizamos pelas práticas de privacidade dessas
            plataformas. Recomendamos a leitura das respectivas políticas de privacidade.
          </p>
        </section>

        <section aria-labelledby="changes-heading">
          <h2 id="changes-heading">9. Alterações nesta Política</h2>
          <p>
            Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos revisá-la
            sempre que visitar o site. A data da última atualização é indicada no início do
            documento.
          </p>
        </section>

        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading">10. Contato e Responsável pelo Tratamento</h2>
          <p>
            Em caso de dúvidas, solicitações de titulares ou exercício de direitos previstos na
            LGPD, entre em contato:
          </p>
          <address className="not-italic bg-stone-100 rounded-lg p-4 text-stone-700">
            <strong>Dra. Maria Bernadeth de Sá Freitas</strong>
            <br />
            Av. Nossa Senhora da Penha, 570, Sala 804 — Praia do Canto
            <br />
            Vitória-ES, CEP 29055-131
            <br />
            <strong>Telefone:</strong>{' '}
            <a href="tel:+552732274804" className="text-green-700 hover:underline">
              (27) 3227-4804
            </a>
            <br />
            <strong>E-mail:</strong> A CONFIRMAR
          </address>
        </section>

        <div className="mt-12 pt-6 border-t border-stone-200">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-900 font-medium transition-colors"
            aria-label="Voltar à página inicial"
          >
            ← Voltar ao início
          </Link>
        </div>
      </article>
    </main>
  )
}
