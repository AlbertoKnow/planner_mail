import './Card.css';

const Card = ({ mail }) => {
  const { subject, from, receivedDateTime } = mail;
  const date = new Date(receivedDateTime).toLocaleDateString('es-VE');
  const sender = from?.emailAddress?.name || from?.emailAddress?.address || '—';

  return (
    <div className="card">
      <p className="card-subject">{subject || '(Sin asunto)'}</p>
      <p className="card-sender">{sender}</p>
      <p className="card-date">{date}</p>
    </div>
  );
};

export default Card;
