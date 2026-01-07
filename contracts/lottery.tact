import "@stdlib/deploy";
import "@stdlib/ownable";

// Contract message opcodes
const OP_COMMIT_ROUND: Int = 1;
const OP_DRAW: Int = 2;
const OP_CLAIM_WINNER: Int = 3;
const OP_VERIFY_INCLUSION: Int = 4;

// Round status flags
const STATUS_NONE: Int = 0;
const STATUS_COMMITTED: Int = 1;
const STATUS_DRAWN: Int = 2;
const STATUS_FINALIZED: Int = 3;

// Round information structure
struct RoundInfo {
    roundId: Int;
    merkleRoot: Cell;
    totalWeight: Int;
    endsAt: Int;
    winningNumber: Int?;
    winner: Address?;
    status: Int;
}

// Message for committing a round
message CommitRound {
    roundId: Int;
    merkleRoot: Cell;
    totalWeight: Int;
    endsAt: Int;
}

// Message for drawing a round
message Draw {
    roundId: Int;
}

// Message for claiming a winner
message ClaimWinner {
    roundId: Int;
    wallet: Address;
    start: Int;
    end: Int;
    salt: Cell;
    proof: Cell;
}

// Message for verifying inclusion
message VerifyInclusion {
    roundId: Int;
    wallet: Address;
    start: Int;
    end: Int;
    salt: Cell;
    proof: Cell;
}

// Events
message RoundCommitted {
    roundId: Int;
    merkleRoot: Cell;
    totalWeight: Int;
    endsAt: Int;
}

message RoundDrawn {
    roundId: Int;
    winningNumber: Int;
}

message WinnerClaimed {
    roundId: Int;
    winner: Address;
}

// Main contract
contract LotteryContract with Deployable, OwnableTransferable {
    owner: Address;
    rounds: map<Int, RoundInfo>;
    
    // Initialize contract with owner
    init(owner: Address) {
        self.owner = owner;
    }
    
    // Commit a new round with merkle root and total weight
    receive(msg: CommitRound) {
        // Only owner can commit rounds
        self.requireOwner();
        
        // Validate inputs
        require(msg.roundId > 0, "Invalid round ID");
        require(msg.totalWeight > 0, "Total weight must be positive");
        require(msg.endsAt > now(), "End time must be in the future");
        
        // Check if round already exists
        let round: RoundInfo? = self.rounds.get(msg.roundId);
        require(round == null, "Round already committed");
        
        // Create new round info
        let newRound: RoundInfo = RoundInfo{
            roundId: msg.roundId,
            merkleRoot: msg.merkleRoot,
            totalWeight: msg.totalWeight,
            endsAt: msg.endsAt,
            winningNumber: null,
            winner: null,
            status: STATUS_COMMITTED
        };
        
        // Store round info
        self.rounds.set(msg.roundId, newRound);
        
        // Emit event
        emit(RoundCommitted{
            roundId: msg.roundId,
            merkleRoot: msg.merkleRoot,
            totalWeight: msg.totalWeight,
            endsAt: msg.endsAt
        });
    }
    
    // Draw a round to determine the winning number
    receive(msg: Draw) {
        // Get round info
        let round: RoundInfo? = self.rounds.get(msg.roundId);
        require(round != null, "Round not found");
        
        // Check round status
        require(round!!.status == STATUS_COMMITTED, "Round not in COMMITTED state");
        
        // Check if round has ended
        require(now() >= round!!.endsAt, "Round has not ended yet");
        
        // Generate random number
        // In a real implementation, this would use a VRF or other secure randomness source
        let randomness: Int = random(0, round!!.totalWeight - 1);
        
        // Update round with winning number
        round!!.winningNumber = randomness;
        round!!.status = STATUS_DRAWN;
        self.rounds.set(msg.roundId, round!!);
        
        // Emit event
        emit(RoundDrawn{
            roundId: msg.roundId,
            winningNumber: randomness
        });
    }
    
    // Claim winner with merkle proof
    receive(msg: ClaimWinner) {
        // Get round info
        let round: RoundInfo? = self.rounds.get(msg.roundId);
        require(round != null, "Round not found");
        
        // Check round status
        require(round!!.status == STATUS_DRAWN, "Round not in DRAWN state");
        require(round!!.winningNumber != null, "Winning number not set");
        
        // Verify the winning number is in the claimed range
        let winningNumber: Int = round!!.winningNumber!!;
        require(winningNumber >= msg.start && winningNumber <= msg.end, "Winning number not in range");
        
        // Verify merkle proof
        let isValid: Bool = self.verifyMerkleProof(
            msg.roundId,
            msg.wallet,
            msg.start,
            msg.end,
            msg.salt,
            msg.proof
        );
        
        require(isValid, "Invalid merkle proof");
        
        // Set winner and update status
        round!!.winner = msg.wallet;
        round!!.status = STATUS_FINALIZED;
        self.rounds.set(msg.roundId, round!!);
        
        // Emit event
        emit(WinnerClaimed{
            roundId: msg.roundId,
            winner: msg.wallet
        });
    }
    
    // Verify inclusion in merkle tree (view method)
    get fun verifyInclusion(roundId: Int, wallet: Address, start: Int, end: Int, salt: Cell, proof: Cell): Bool {
        // Get round info
        let round: RoundInfo? = self.rounds.get(roundId);
        require(round != null, "Round not found");
        
        return self.verifyMerkleProof(roundId, wallet, start, end, salt, proof);
    }
    
    // Helper function to verify merkle proof
    fun verifyMerkleProof(roundId: Int, wallet: Address, start: Int, end: Int, salt: Cell, proof: Cell): Bool {
        // Get round info
        let round: RoundInfo? = self.rounds.get(roundId);
        require(round != null, "Round not found");
        
        // Create leaf hash
        let leaf: Cell = self.createLeafHash(roundId, wallet, start, end, salt);
        
        // Verify proof against merkle root
        return self.verifyProof(leaf, proof, round!!.merkleRoot);
    }
    
    // Create leaf hash from participant data
    fun createLeafHash(roundId: Int, wallet: Address, start: Int, end: Int, salt: Cell): Cell {
        // Encode leaf data
        let builder: Builder = beginCell()
            .storeInt(roundId, 32)
            .storeAddress(wallet)
            .storeInt(start, 64)
            .storeInt(end, 64)
            .storeRef(salt);
            
        return builder.endCell().hash();
    }
    
    // Verify merkle proof
    fun verifyProof(leaf: Cell, proof: Cell, root: Cell): Bool {
        let currentHash: Cell = leaf;
        let proofSlice: Slice = proof.beginParse();
        
        while (proofSlice.remainingRefs() > 0) {
            let siblingHash: Cell = proofSlice.loadRef();
            
            // Deterministic ordering of hashes
            if (currentHash.hash() < siblingHash.hash()) {
                currentHash = beginCell()
                    .storeRef(currentHash)
                    .storeRef(siblingHash)
                    .endCell()
                    .hash();
            } else {
                currentHash = beginCell()
                    .storeRef(siblingHash)
                    .storeRef(currentHash)
                    .endCell()
                    .hash();
            }
        }
        
        return currentHash.hash() == root.hash();
    }
    
    // Get round information
    get fun getRound(roundId: Int): RoundInfo? {
        return self.rounds.get(roundId);
    }
    
    // Get winning number for a round
    get fun getWinningNumber(roundId: Int): Int? {
        let round: RoundInfo? = self.rounds.get(roundId);
        if (round == null) {
            return null;
        }
        return round!!.winningNumber;
    }
    
    // Get winner for a round
    get fun getWinner(roundId: Int): Address? {
        let round: RoundInfo? = self.rounds.get(roundId);
        if (round == null) {
            return null;
        }
        return round!!.winner;
    }
}
