import './Card.css';

const Card = ({ mail }) => {
  const sender = mail.From?.EmailAddress?.Name || mail.From?.EmailAddress?.Address || '—';
  const date   = new Date(mail.ReceivedDateTime).toLocaleDateString('es-VE');

  return (
    <div className="card">
      <p className="card-subject">{mail.Subject || '(Sin asunto)'}</p>
      <p className="card-sender">{sender}</p>
      <p className="card-date">{date}</p>
    </div>
  );
};

export default Card;
