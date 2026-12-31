import { useMemo, useState } from 'react';
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import { Trash, CircleQuestionMark } from 'lucide-react';

import Modal from '@/components/ui/Modal';
import Field from '@/components/form/Field';
import Input from '@/components/form/Input';
import MaskedInput from '@/components/form/MaskedInput';
import visa from '@/assets/images/profile/visa.svg';

import {
  getInitialCardForm,
  isExpiredDate,
  maskCardLastDigits,
} from '@/utils/payment';

function CardListItem({ card, onDelete }) {
  return (
    <dl className="flex w-64 items-center justify-between rounded-xl border p-4 text-sm font-medium text-dark-gray lg:w-80">
      <div className="flex flex-col">
        <div className="flex gap-2">
          {card.brandImage && (
            <img
              className="h-11"
              src={card.brandImage}
              alt={card.brandName || 'Bandeira do cartão'}
            />
          )}

          <div className="mt-2.5">
            <dd>{card.identifier || 'Cartão sem apelido'}</dd>
          </div>
        </div>

        <div>
          <dd>{maskCardLastDigits(card.number)}</dd>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDelete(card.id)}
        className="cursor-pointer text-brand-primary transition-colors hover:text-brand-tertiary"
        aria-label={`Excluir cartão ${card.identifier || ''}`}
      >
        <Trash size={18} />
      </button>
    </dl>
  );
}

function CvvHelp({ onClose }) {
  return (
    <div className="w-full max-w-md rounded bg-white p-6">
      <h2 className="mb-4 text-lg font-bold text-dark-gray">Atenção</h2>
      <p className="text-sm leading-6 text-dark-gray-2">
        O número CVV é representado pelos três últimos dígitos no verso do seu cartão.
        Em cartões American Express, o CVV é um número de 4 dígitos na frente do cartão.
      </p>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="h-11 rounded-lg bg-brand-primary px-5 text-sm font-bold text-white transition-colors hover:bg-brand-tertiary cursor-pointer"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}

function CardFormModal({
  open,
  onClose,
  form,
  onChange,
  onFocus,
  onSubmit,
  onOpenCvvHelp,
}) {

  return (
    <Modal visible={open} onClose={onClose}>
      <div className="flex w-78.75 max-h-[90vh] flex-col overflow-y-auto rounded bg-white px-5 pt-4 pb-5 shadow lg:w-175 lg:flex-row lg:gap-6 lg:px-4">
        <div className="flex-1">
          <h3 className="mt-1 text-dark-gray">Informações do cartão</h3>

          <div className="mb-4 w-full border-t border-light-gray-2" />

          <form
            className="flex flex-col items-start rounded p-1"
            onSubmit={onSubmit}
          >
            <Field label="Apelido do cartão (opcional):" htmlFor="identifier">
              <Input
                id="identifier"
                name="identifier"
                autoComplete="organization"
                value={form.identifier}
                onChange={onChange}
                onFocus={onFocus}
              />
            </Field>

            <Field label="Número do cartão:" htmlFor="number">
              <MaskedInput
                id="number"
                name="number"
                mask="0000 0000 0000 0000"
                required
                autoComplete="cc-number"
                value={form.number}
                onAccept={(value) =>
                  onChange({ target: { name: 'number', value } })
                }
                onFocus={onFocus}

                placeholder="0000 0000 0000 0000"
              />
            </Field>

            <Field label="Nome impresso no cartão:" htmlFor="name">
              <Input
                id="name"
                name="name"
                required
                autoComplete="cc-name"
                pattern="^(?=.*[A-Za-z])[A-Za-z\s]+$"
                value={form.name}
                onChange={onChange}
                onFocus={onFocus}
              />
            </Field>

            <div className="grid w-full gap-3 lg:grid-cols-2">
              <Field label="Validade:" htmlFor="expiry">
                <MaskedInput
                  id="expiry"
                  name="expiry"
                  mask="00/00"
                  required
                  autoComplete="cc-exp"
                  value={form.expiry}
                  onAccept={(value) =>
                    onChange({ target: { name: 'expiry', value } })
                  }
                  onFocus={onFocus}
                  placeholder="MM/AA"
                />
              </Field>

              <Field label="CVV:" htmlFor="cvc">
                <div className="relative">
                  <Input
                    id="cvc"
                    name="cvc"
                    required
                    autoComplete="cc-csc"
                    pattern="^\d{3,4}$"
                    value={form.cvc}
                    onChange={onChange}
                    onFocus={onFocus}
                  />
                  <button
                    type="button"
                    onClick={onOpenCvvHelp}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-dark-gray-3"
                    aria-label="Ajuda sobre CVV"
                  >
                    <CircleQuestionMark />
                  </button>
                </div>
              </Field>
            </div>

            <div className="mt-2 flex w-full items-center justify-center gap-3 lg:justify-end">
              <button
                className="h-11 w-28 rounded bg-brand-primary cursor-pointer px-4 py-2 text-sm font-bold tracking-wider text-white shadow-md transition-colors hover:bg-brand-tertiary"
                type="submit"
              >
                Salvar
              </button>

              <button
                className="h-11 w-28 rounded px-4 py-2 cursor-pointer text-sm font-bold tracking-wider border text-brand-primary bg-light-gray-3 border-light-gray-2 hover:border-brand-primary"
                type="button"
                onClick={onClose}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>

        <div className="mt-4 hidden lg:block">
          <Cards
            number={form.number}
            expiry={form.expiry}
            cvc={form.cvc}
            name={form.name}
            focused={form.focus}
            placeholders={{ name: 'NOME' }}
            locale={{ valid: 'Validade' }}
          />
        </div>
      </div>
    </Modal>
  );
}

function PaymentMethodsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCvvHelpOpen, setIsCvvHelpOpen] = useState(false);

  const [form, setForm] = useState(getInitialCardForm());

  const [cards, setCards] = useState([
    {
      id: 1,
      identifier: 'C6 Black',
      number: '4756 5469 8547 2020',
      name: 'Francisco Antonio Pereira',
      expiry: '12/25',
      cvc: '123',
      brandImage: visa,
      brandName: 'Visa',
    },
  ]);

  const hasCards = useMemo(() => cards.length > 0, [cards]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputFocus = (e) => {
    setForm((prev) => ({ ...prev, focus: e.target.name }));
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm('Deseja excluir este cartão?');

    if (!confirmed) return;

    setCards((prev) => prev.filter((card) => card.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isExpiredDate(form.expiry)) {
      window.alert('Data de validade expirada');
      return;
    }

    const confirmed = window.confirm('Dados cadastrados com sucesso!');

    if (!confirmed) return;

    setForm(getInitialCardForm());
    setIsAddModalOpen(false);
  };

  return (
    <div>
      <section className="mx-5 flex h-116.5 min-w-78.75 flex-col items-start justify-start rounded bg-white px-5 font-sans lg:mr-25.25 lg:w-222.5 lg:py-5">
        <div className="mt-1 flex w-full flex-col lg:flex-row lg:items-center lg:justify-between">
          <h6 className="order-0 text-sm font-bold leading-5.5 tracking-[0.75px] text-dark-gray-2">
            Cartões cadastrados
          </h6>

          <button
            type="button"
            className="-order-1 mt-4 mr-3 mb-3 text-end text-sm font-semibold text-brand-primary underline underline-offset-[3px] transition-colors hover:text-brand-tertiary lg:order-1 lg:mt-1 lg:mr-4 cursor-pointer"
            onClick={() => setIsAddModalOpen(true)}
          >
            Adicionar cartão
          </button>
        </div>

        <div className="my-1 w-full border-t border-light-gray-2 lg:mb-3" />

        <div className="mt-3 flex lg:mt-2">
          {hasCards &&
            cards.map((card) => (
              <CardListItem
                key={card.id}
                card={card}
                onDelete={handleDelete}
              />
            ))}
        </div>
      </section>

      <CardFormModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        form={form}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onSubmit={handleSubmit}
        onOpenCvvHelp={() => setIsCvvHelpOpen(true)}
      />

      <Modal
        visible={isCvvHelpOpen}
        onClose={() => setIsCvvHelpOpen(false)}
      >
        <CvvHelp onClose={() => setIsCvvHelpOpen(false)} />
      </Modal>
    </div>
  );
}

export default PaymentMethodsPage;