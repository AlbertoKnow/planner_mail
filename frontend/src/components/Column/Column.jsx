import { Droppable, Draggable } from '@hello-pangea/dnd';
import Card from '../Card/Card';
import './Column.css';

const COLUMN_COLORS = {
  Pendiente: '#0078d4',
  Pausado:   '#f7a800',
  Culminado: '#107c10',
};

const Column = ({ columnId, label, mails }) => {
  const color = COLUMN_COLORS[columnId] || '#888';

  return (
    <div className="column">
      <div className="column-header" style={{ borderTop: `3px solid ${color}` }}>
        <span className="column-title">{label}</span>
        <span className="column-count">{mails.length}</span>
      </div>

      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            className={`column-body ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {mails.map((mail, index) => (
              <Draggable key={mail.id} draggableId={mail.id} index={index}>
                {(prov) => (
                  <div
                    ref={prov.innerRef}
                    {...prov.draggableProps}
                    {...prov.dragHandleProps}
                  >
                    <Card mail={mail} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
