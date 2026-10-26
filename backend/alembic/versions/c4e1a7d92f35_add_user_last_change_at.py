"""add user last_change_at

Revision ID: c4e1a7d92f35
Revises: b8be7b6fca8c
Create Date: 2026-10-26 09:12:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c4e1a7d92f35'
down_revision: Union[str, Sequence[str], None] = 'b8be7b6fca8c'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('users', sa.Column('last_change_at', sa.DateTime(timezone=True), nullable=True))
    # Istniejące konta: najlepsze dostępne przybliżenie to ostatnia aktualizacja
    # któregokolwiek z ich pól (NULL, jeśli nie mają żadnych).
    op.execute(
        """
        UPDATE users SET last_change_at = (
            SELECT MAX(w.updated_at)
            FROM widgets w JOIN tabs t ON t.id = w.tab_id
            WHERE t.user_id = users.id
        )
        """
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('users', 'last_change_at')
