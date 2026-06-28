/* Quiz bank — Deep Learning I: Neural Networks
   exam:true  => appeared on Online Assessment 1 (high priority)
   type: "single" | "multi";  answer = array of correct option indices */
window.QUIZ = [

/* ========== SECTION A — Single correct (past exam) ========== */
{
  id:"a1", topic:"Why Deep Learning", exam:true, type:"single",
  q:"What is the primary advantage of deep learning over classical ML with hand-crafted features?",
  options:[
    "Deep learning always requires less training data",
    "Deep learning automatically learns hierarchical feature representations from raw data",
    "Deep learning models are always faster at inference time",
    "Deep learning does not require a loss function to train"
  ],
  answer:[1],
  explain:"DL performs <b>representation learning</b> — it learns features end-to-end (edges → textures → parts → objects) instead of relying on engineered ones. It usually needs <i>more</i> data, isn't necessarily faster, and always trains by minimising a loss."
},
{
  id:"a2", topic:"Perceptron → MLP", exam:true, type:"single",
  q:"The Universal Approximation Theorem guarantees a feedforward network with one hidden layer can approximate any continuous function on a compact set, provided:",
  options:[
    "The network uses only linear activation functions",
    "The hidden layer has sufficiently many neurons and uses a non-linear activation function",
    "The network has at least three hidden layers",
    "The learning rate is set below 0.001"
  ],
  answer:[1],
  explain:"UAT needs a <b>non-linear</b> activation plus <b>enough neurons</b> (possibly a huge number). It guarantees a solution <i>exists</i> — not that it's easy to find, nor how much data/compute you need."
},
{
  id:"a3", topic:"Perceptron → MLP", exam:true, type:"single",
  q:"A single perceptron cannot solve the XOR problem because:",
  options:[
    "The perceptron uses a non-differentiable activation function",
    "XOR has more than two input features",
    "XOR is not linearly separable, and a single perceptron can only produce a linear decision boundary",
    "The perceptron lacks a bias term"
  ],
  answer:[2],
  explain:"XOR needs a non-linear boundary; one perceptron draws a single straight line. A 2-2-1 MLP (one hidden layer with 2 neurons) solves it — this is why depth matters."
},
{
  id:"a4", topic:"Activations", exam:true, type:"single",
  q:"What is the output of ReLU(x) when x = −5?",
  options:["0", "−5", "5", "−1"],
  answer:[0],
  explain:"ReLU(x) = max(0, x). Any negative input maps to 0."
},
{
  id:"a5", topic:"Backpropagation", exam:true, type:"single",
  q:"Backpropagation computes gradients efficiently by:",
  options:[
    "Perturbing each parameter individually and measuring the loss change",
    "Applying the chain rule of calculus, propagating error signals from the output layer back toward the input",
    "Using a second-order Taylor expansion of the loss surface",
    "Randomly sampling gradients and averaging them"
  ],
  answer:[1],
  explain:"Backprop = reverse-mode autodiff. The chain rule turns one hard global gradient into many easy local products, propagated output → input. (Perturbing each parameter is numerical gradient checking — far too slow for training.)"
},
{
  id:"a6", topic:"Loss & Optimization", exam:true, type:"single",
  q:"If the true label is class 2 (one-hot <span class='m'>[0, 1, 0]</span>) and the predicted probabilities are <span class='m'>[0.2, 0.7, 0.1]</span>, what is the cross-entropy loss?",
  options:["−log(0.2) = 1.61", "−log(0.7) ≈ 0.36", "−log(0.1) = 2.30", "−(log(0.2) + log(0.7) + log(0.1))"],
  answer:[1],
  explain:"Cross-entropy = −Σ yᵢ·log(pᵢ). With one-hot labels only the true class survives, so it's −log(p_true) = −log(0.7) ≈ 0.357."
},
{
  id:"a7", topic:"Loss & Optimization", exam:true, type:"single",
  q:"The Adam optimizer combines ideas from which two methods?",
  options:[
    "L-BFGS and vanilla SGD",
    "Nesterov momentum and dropout",
    "Momentum (first moment) and RMSProp (second moment / adaptive learning rates)",
    "AdaGrad and batch normalization"
  ],
  answer:[2],
  explain:"Adam = <b>momentum</b> (1st moment, β₁=0.9) + <b>RMSProp</b> (2nd moment, β₂=0.999) + bias correction. Default lr ≈ 0.001 works for ~90% of problems."
},
{
  id:"a8", topic:"Regularization", exam:true, type:"single",
  q:"During training with dropout rate p = 0.5, what adjustment is made at test time when using inverted dropout?",
  options:[
    "Half the neurons are still dropped at random",
    "Weights are multiplied by 0.5 at test time",
    "No adjustment at test time; during training, activations are scaled by 1/(1−p) so test-time outputs are already on the correct scale",
    "The model is retrained from scratch without dropout"
  ],
  answer:[2],
  explain:"Inverted dropout scales surviving activations by 1/(1−p) <i>during training</i>, so inference is a plain forward pass with all neurons — just remember <span class='m'>model.eval()</span>."
},
{
  id:"a9", topic:"Init & Normalization", exam:true, type:"single",
  q:"Batch normalization normalizes the inputs to a layer by:",
  options:[
    "Clipping all values to the range [−1, 1]",
    "Dividing by the maximum value in the entire dataset",
    "Subtracting the mini-batch mean and dividing by the mini-batch standard deviation, then applying learnable scale and shift parameters",
    "Applying L2 normalization to each feature vector"
  ],
  answer:[2],
  explain:"BN: (x − μ_batch)/σ_batch, then learnable γ (scale) and β (shift). At inference it uses running averages — so <span class='m'>model.eval()</span> matters."
},
{
  id:"a10", topic:"Init & Normalization", exam:true, type:"single",
  q:"He initialization is specifically designed for networks using which type of activation function?",
  options:["Sigmoid", "Tanh", "ReLU and its variants", "Softmax"],
  answer:[2],
  explain:"ReLU zeros half its inputs, halving variance per layer. He init uses Var(w)=2/n_in to compensate. Xavier (1/n_in) is for symmetric tanh/sigmoid."
},
{
  id:"a11", topic:"Activations", exam:true, type:"single",
  q:"Leaky ReLU was introduced primarily to address which limitation of standard ReLU?",
  options:[
    "ReLU is not differentiable at x = 0",
    "Neurons with negative inputs always output zero, and if they never activate they stop learning entirely (the “dying ReLU” problem)",
    "ReLU outputs are unbounded for positive inputs",
    "ReLU cannot be used with batch normalization"
  ],
  answer:[1],
  explain:"A “dead” ReLU stuck on negative inputs outputs 0 and gets zero gradient forever. Leaky ReLU gives a small negative slope (e.g. 0.01x) so gradient keeps flowing."
},
{
  id:"a12", topic:"CNNs", exam:true, type:"single",
  q:"In a fully connected layer with input dimension 512 and output dimension 256, how many bias parameters are there?",
  options:["512", "256", "512 × 256 = 131,072", "512 + 256 = 768"],
  answer:[1],
  explain:"One bias per output neuron → 256. (131,072 is the number of <i>weights</i>, not biases.)"
},
{
  id:"a13", topic:"Loss & Optimization", exam:true, type:"single",
  q:"A learning-rate schedule that reduces the learning rate when the validation loss stops improving is called:",
  options:["Cosine annealing", "Warm-up scheduling", "ReduceLROnPlateau", "Cyclical learning rate"],
  answer:[2],
  explain:"ReduceLROnPlateau watches a metric (e.g. val loss) and cuts the LR by a factor when it plateaus. Cosine annealing decays smoothly regardless of the metric."
},
{
  id:"a14", topic:"Backpropagation", exam:true, type:"single",
  q:"Numerical gradient checking verifies backpropagation by comparing analytic gradients with:",
  options:[
    "Gradients computed on the validation set instead of the training set",
    "Gradients from a different optimizer",
    "Finite-difference approximations: [f(x + ε) − f(x − ε)] / (2ε)",
    "Randomly generated gradient vectors"
  ],
  answer:[2],
  explain:"The central finite-difference estimate approximates the true derivative. If analytic (backprop) and numerical gradients match, the backward pass is correct."
},
{
  id:"a15", topic:"Regularization", exam:true, type:"single",
  q:"Early stopping as a regularization technique works by:",
  options:[
    "Reducing the number of neurons in the network",
    "Adding a penalty term to the loss function",
    "Monitoring validation loss during training and halting when it begins to increase, selecting the best checkpoint",
    "Randomly removing training samples in each epoch"
  ],
  answer:[2],
  explain:"Training loss keeps falling but validation loss eventually rises (overfitting). Early stopping keeps the checkpoint at the validation-loss minimum."
},

/* ========== SECTION B — Multiple correct (past exam) ========== */
{
  id:"b1", topic:"Activations", exam:true, type:"multi",
  q:"Which of the following are valid advantages of ReLU over the sigmoid activation function?",
  options:[
    "ReLU does not saturate for positive inputs, reducing the vanishing gradient problem",
    "ReLU is computationally cheaper to evaluate (a simple thresholding operation)",
    "ReLU outputs are always bounded between 0 and 1",
    "ReLU leads to sparse activations (many neurons output exactly 0), which can be beneficial"
  ],
  answer:[0,1,3],
  explain:"ReLU is <b>unbounded</b> for positive inputs (not 0–1 — that's sigmoid), so option 3 is false. The other three are genuine advantages."
},
{
  id:"b2", topic:"Backpropagation", exam:true, type:"multi",
  q:"Which of the following statements about backpropagation and computational graphs are correct?",
  options:[
    "Each node in the computational graph computes a local gradient during the backward pass",
    "The chain rule is used to combine local gradients with upstream gradients",
    "Intermediate results from the forward pass must be stored for use during the backward pass",
    "Backpropagation requires the loss function to be convex"
  ],
  answer:[0,1,2],
  explain:"Backprop works fine on non-convex losses (almost all deep nets) — convexity is <b>not</b> required. The first three describe how reverse-mode autodiff actually works."
},
{
  id:"b3", topic:"Loss & Optimization", exam:true, type:"multi",
  q:"Which of the following are true about SGD with momentum compared to vanilla SGD?",
  options:[
    "It guarantees convergence to the global minimum",
    "It accumulates a velocity term from past gradients",
    "It dampens oscillations in directions of high curvature",
    "It accelerates movement along directions with consistent gradients"
  ],
  answer:[1,2,3],
  explain:"Momentum builds velocity, smooths zig-zagging, and speeds up along consistent directions — but it does <b>not</b> guarantee a global minimum (the loss is non-convex)."
},
{
  id:"b4", topic:"Regularization", exam:true, type:"multi",
  q:"Which of the following techniques help reduce overfitting in deep neural networks?",
  options:[
    "L2 regularization (weight decay)",
    "Dropout",
    "Increasing the learning rate to very large values",
    "Early stopping based on validation loss"
  ],
  answer:[0,1,3],
  explain:"L2, dropout and early stopping are core anti-overfitting tools. A very large LR causes divergence/instability — it is not a regularizer."
},

/* ========== SECTION C — Multiple correct, applied (past exam) ========== */
{
  id:"c1", topic:"Backpropagation", exam:true, type:"multi",
  q:"Which of the following gradient values are correct?",
  hint:"Select all that apply.",
  fig:"L = (wx + b − y)²   with  w=2, x=3, b=1, y=5\nForward:  wx = 6 → wx+b = 7 → (wx+b−y) = 2 → L = 4\nBackward starts with ∂L/∂L = 1",
  options:[
    "∂L/∂(wx+b−y) = 4",
    "∂L/∂(wx+b) = 4",
    "∂L/∂w = 12",
    "∂L/∂b = 12"
  ],
  answer:[0,1,2],
  explain:"Let u = wx+b−y = 2. ∂L/∂u = 2u = 4. Since y is constant, ∂L/∂(wx+b) = 4 too. Then ∂L/∂w = 4·x = 4·3 = <b>12</b>, but ∂L/∂b = 4·1 = <b>4</b> (not 12) — so the last option is wrong."
},
{
  id:"c2", topic:"Regularization", exam:true, type:"multi",
  q:"The figure shows training loss (solid) and validation loss (dashed) vs. epoch. Which statements are correct?",
  hint:"Select all that apply.",
  fig:"loss\n 1.0 |\\\n     | \\___ train (keeps falling)\n     |  \\....\\___\n     |   '....    ___..-''  val (min ≈ epoch 15, then rises)\n     +-------------------------- epoch\n        5   15      30",
  options:[
    "The model is underfitting — both losses are too high throughout training",
    "The best checkpoint to deploy is from epoch 30, where the training loss is lowest",
    "The best checkpoint to deploy is from approximately epoch 15, where validation loss is at its minimum",
    "Increasing model capacity would fix the rising validation loss",
    "A lower training loss always indicates better generalization to unseen data"
  ],
  answer:[2],
  explain:"Classic overfitting: train loss falls while val loss bottoms out (~epoch 15) then climbs. Deploy the val-loss minimum (early stopping). More capacity would overfit <i>more</i>, and low train loss ≠ good generalization."
},
{
  id:"c3", topic:"Activations", exam:true, type:"multi",
  q:"The figure shows four activation functions labelled P, Q, R, S. Which identifications are correct?",
  hint:"Select all that apply.",
  figSvg:[
    '<svg viewBox="0 0 420 360" role="img" aria-label="Four activation function graphs labelled P, Q, R, S" style="width:100%;max-width:440px;height:auto">',
    '<style>',
    '.ax{stroke:var(--line-2);stroke-width:1.2}',
    '.cv{fill:none;stroke:var(--brand);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}',
    '.lb{fill:var(--ink);font:700 15px var(--sans);}',
    '.tk{fill:var(--muted);font:11px var(--sans);}',
    '</style>',
    /* P — step */
    '<g transform="translate(0,0)">',
      '<line class="ax" x1="20" y1="110" x2="190" y2="110"/><line class="ax" x1="100" y1="40" x2="100" y2="155"/>',
      '<line class="ax" x1="96" y1="75" x2="104" y2="75"/><text class="tk" x="86" y="79" text-anchor="end">1</text>',
      '<path class="cv" d="M20,110 L100,110 L100,75 L185,75"/>',
      '<text class="lb" x="100" y="22" text-anchor="middle">P</text>',
    '</g>',
    /* Q — sigmoid */
    '<g transform="translate(220,0)">',
      '<line class="ax" x1="20" y1="110" x2="190" y2="110"/><line class="ax" x1="100" y1="40" x2="100" y2="155"/>',
      '<line class="ax" x1="96" y1="75" x2="104" y2="75"/><text class="tk" x="86" y="79" text-anchor="end">1</text>',
      '<path class="cv" d="M20,109.4 L40,108.4 L60,105.8 L80,100.6 L100,92.5 L120,84.4 L140,79.2 L160,76.6 L185,75.4"/>',
      '<text class="lb" x="100" y="22" text-anchor="middle">Q</text>',
    '</g>',
    /* R — ReLU */
    '<g transform="translate(0,185)">',
      '<line class="ax" x1="20" y1="110" x2="190" y2="110"/><line class="ax" x1="100" y1="40" x2="100" y2="155"/>',
      '<path class="cv" d="M20,110 L100,110 L140,40"/>',
      '<text class="lb" x="100" y="22" text-anchor="middle">R</text>',
    '</g>',
    /* S — Leaky ReLU */
    '<g transform="translate(220,185)">',
      '<line class="ax" x1="20" y1="110" x2="190" y2="110"/><line class="ax" x1="100" y1="40" x2="100" y2="155"/>',
      '<path class="cv" d="M20,124 L100,110 L140,40"/>',
      '<text class="lb" x="100" y="22" text-anchor="middle">S</text>',
    '</g>',
    '</svg>'
  ].join(""),
  options:[
    "Q is the sigmoid function — its output is bounded between 0 and 1",
    "R is ReLU — it outputs 0 for all negative inputs",
    "S is Leaky ReLU — it has a small non-zero slope for negative inputs",
    "P is the tanh function",
    "P is a step function — it outputs either 0 or 1 with a discontinuity at x = 0"
  ],
  answer:[0,1,2,4],
  explain:"P = step, Q = sigmoid, R = ReLU, S = Leaky ReLU. P is the step (Heaviside) function, not tanh — tanh is a smooth S-curve ranging −1 to 1."
},

/* ========== PRACTICE BANK — from the lecture handouts ========== */
{
  id:"p1", topic:"Why Deep Learning", exam:false, type:"single",
  q:"Why does adding more training data keep helping deep learning but eventually stops helping classical ML with fixed hand-crafted features?",
  options:[
    "Classical ML can't load large datasets into memory",
    "Hand-crafted features are a fixed ceiling, while deep nets learn richer representations as data grows",
    "Deep learning uses a smaller learning rate",
    "Classical models always have more parameters"
  ],
  answer:[1],
  explain:"Fixed features cap performance — more data can't improve a representation that's already maxed out. Deep networks improve their learned features as data scales."
},
{
  id:"p2", topic:"Perceptron → MLP", exam:false, type:"single",
  q:"Why is stacking 100 linear layers without activation functions equivalent to a single linear layer?",
  options:[
    "Because gradients vanish after 100 layers",
    "Because the product of many matrices is itself a single matrix (linear∘linear = linear)",
    "Because the bias terms cancel out",
    "Because ReLU is applied automatically"
  ],
  answer:[1],
  explain:"W₁₀₀·…·W₁ collapses to one matrix W. Only a non-linear activation between layers breaks this collapse and lets depth add expressive power."
},
{
  id:"p3", topic:"Perceptron → MLP", exam:false, type:"single",
  q:"For a binary classification problem, which activation pairing is standard?",
  options:[
    "Sigmoid in hidden layers, softmax on the output",
    "ReLU in hidden layers, sigmoid on the output",
    "Tanh in hidden layers, ReLU on the output",
    "Linear in hidden layers, sigmoid on the output"
  ],
  answer:[1],
  explain:"ReLU hidden layers avoid vanishing gradients; a single sigmoid output squashes to (0,1) for a probability. Sigmoid in hidden layers would cause vanishing gradients."
},
{
  id:"p4", topic:"Backpropagation", exam:false, type:"single",
  q:"A sigmoid network has 20 hidden layers. Roughly what gradient reaches the first layer, and what's the consequence?",
  options:[
    "≈ 0.25²⁰ ≈ 10⁻¹² — the gradient vanishes and early layers barely learn",
    "≈ 20 × 0.25 = 5 — the gradient explodes",
    "≈ 1 — gradients are unaffected by depth",
    "Exactly 0 — training is impossible by definition"
  ],
  answer:[0],
  explain:"Sigmoid's max derivative is 0.25. Multiplying 20 such factors gives ~10⁻¹². Early layers stay near their random init — the vanishing gradient problem (why ReLU/skip connections matter)."
},
{
  id:"p5", topic:"Loss & Optimization", exam:false, type:"single",
  q:"When binary cross-entropy is paired with a sigmoid output, the gradient w.r.t. the pre-activation z simplifies to:",
  options:["ŷ(1−ŷ)", "ŷ − y", "(ŷ − y)·σ′(z)", "−log(ŷ)"],
  answer:[1],
  explain:"The sigmoid derivative cancels, leaving the clean gradient ŷ − y. This stays proportional to the error even at saturation — unlike MSE+sigmoid, which vanishes."
},
{
  id:"p6", topic:"Regularization", exam:false, type:"single",
  q:"With dropout rate p = 0.5 over n neurons, roughly how many sub-networks does a single dropout-trained model approximate?",
  options:["n", "2ⁿ", "n²", "n/2"],
  answer:[1],
  explain:"Each forward pass uses a random mask → a different sub-network. With n neurons there are 2ⁿ possible masks; inference with all neurons approximates averaging this implicit ensemble."
},
{
  id:"p7", topic:"Init & Normalization", exam:false, type:"single",
  q:"For a 10-class classifier, what is the expected loss at initialization (random uniform predictions)?",
  options:["0", "ln(10) ≈ 2.30", "10", "ln(2) ≈ 0.69"],
  answer:[1],
  explain:"Random softmax assigns 1/10 to the true class, so cross-entropy ≈ −ln(1/10) = ln(10) ≈ 2.30. A starting loss far from this (e.g. 4.5) signals a bug — wrong loss, double softmax, or bad labels."
},
{
  id:"p8", topic:"Init & Normalization", exam:false, type:"multi",
  q:"Which statements correctly contrast BatchNorm and LayerNorm?",
  options:[
    "BatchNorm normalizes each feature across the batch",
    "LayerNorm normalizes each sample across its features",
    "LayerNorm is preferred for Transformers and variable-length sequences",
    "BatchNorm needs no running statistics and behaves identically in train and eval mode"
  ],
  answer:[0,1,2],
  explain:"BN = per-feature across the batch (needs running stats; differs in eval mode). LN = per-sample across features, which is why it suits Transformers / batch-size-1 inference."
},
{
  id:"p9", topic:"CNNs", exam:false, type:"single",
  q:"An input of size 13×13 is convolved with a 5×5 filter, padding = 2, stride = 2. What is the output size?",
  options:["7×7", "6×6", "9×9", "13×13"],
  answer:[0],
  explain:"Output = (W − F + 2P)/S + 1 = (13 − 5 + 4)/2 + 1 = 12/2 + 1 = 7. So 7×7."
},
{
  id:"p10", topic:"CNNs", exam:false, type:"single",
  q:"Why does a convolutional layer use far fewer parameters than a fully-connected layer on an image?",
  options:[
    "It uses lower-precision arithmetic",
    "Parameter sharing — the same small filter (e.g. 9 weights for 3×3) is reused at every spatial location",
    "It discards the colour channels",
    "It only processes the image edges"
  ],
  answer:[1],
  explain:"A 3×3 filter has just 9 weights regardless of image size, applied everywhere (local connectivity + weight sharing). This exploits the fact that a pattern can appear anywhere in an image."
},
{
  id:"p11", topic:"CNN Architectures", exam:false, type:"single",
  q:"A 56-layer plain network has HIGHER training error than a 20-layer one. What problem is this?",
  options:[
    "Overfitting — it memorized the training set",
    "The degradation / optimization problem — deeper plain nets are harder to optimize (solved by residual skip connections)",
    "Vanishing labels",
    "Underfitting due to too little data"
  ],
  answer:[1],
  explain:"Higher <i>training</i> error rules out overfitting. Deeper plain nets struggle to even learn identity mappings; ResNet's shortcut y = F(x)+x gives a gradient highway and fixes this."
},
{
  id:"p12", topic:"CNN Architectures", exam:false, type:"single",
  q:"What is the main role of 1×1 convolutions in Inception / ResNet bottleneck blocks?",
  options:[
    "To increase the spatial resolution",
    "To mix channels at each pixel and reduce channel count before expensive ops, saving computation",
    "To add non-linearity to the pooling layers",
    "To replace the softmax classifier"
  ],
  answer:[1],
  explain:"A 1×1 conv mixes channels without touching spatial dims. Reducing 256→64 channels before a 3×3/5×5 conv can cut computation by ~90%."
},
{
  id:"p13", topic:"Transfer Learning", exam:false, type:"single",
  q:"You have 300 labelled flower photos (5 species) and a pre-trained ResNet. Best strategy?",
  options:[
    "Train ResNet from scratch on the 300 images",
    "Feature extraction — freeze the backbone, train only a new classification head",
    "Fine-tune every layer with a large learning rate",
    "Use a non-neural model only"
  ],
  answer:[1],
  explain:"300 images is tiny and flowers resemble ImageNet classes. Freeze the pre-trained features and train just the head; full fine-tuning/scratch would overfit."
},
{
  id:"p14", topic:"Transfer Learning", exam:false, type:"single",
  q:"In U-Net, what do the skip connections from encoder to decoder provide?",
  options:[
    "They reduce the number of parameters",
    "They pass high-resolution spatial detail to the decoder, preventing blurry boundaries",
    "They add dropout regularization",
    "They convert the network to a classifier"
  ],
  answer:[1],
  explain:"Downsampling destroys fine spatial detail. Skip connections feed encoder feature maps straight to the matching decoder stage so edges/boundaries stay sharp — key for segmentation."
},
{
  id:"p15", topic:"RNNs", exam:false, type:"single",
  q:"In the vanilla RNN recurrence hₜ = tanh(W_xh·xₜ + W_hh·hₜ₋₁ + b), what does W_hh connect?",
  options:[
    "Input to hidden",
    "Hidden to output",
    "Previous hidden state to current hidden state (the memory update)",
    "Output to input"
  ],
  answer:[2],
  explain:"W_hh is the recurrent (hidden→hidden) matrix carrying memory across timesteps. W_xh is input→hidden, W_hy is hidden→output. All three are shared across every timestep."
},
{
  id:"p16", topic:"RNNs", exam:false, type:"single",
  q:"If the largest singular value of W_hh is 0.9 and the sequence is 50 steps long, how much gradient from step 50 reaches step 1?",
  options:["≈ 0.9 × 50 = 45", "≈ 0.9⁵⁰ ≈ 0.5% — almost none", "≈ 90%", "Exactly 0"],
  answer:[1],
  explain:"Gradients scale like (0.9)⁵⁰ ≈ 0.005. The early input is effectively unlearnable — the vanishing-gradient limit that motivates LSTMs/GRUs."
},
{
  id:"p17", topic:"LSTMs & GRUs", exam:false, type:"single",
  q:"Why does the LSTM cell-state update Cₜ = fₜ⊙Cₜ₋₁ + iₜ⊙C̃ₜ help gradient flow?",
  options:[
    "Because it uses softmax gates",
    "Because the additive form gives ∂Cₜ/∂Cₜ₋₁ = fₜ, avoiding the repeated matrix multiply that causes vanishing gradients",
    "Because it removes the need for backprop",
    "Because it has fewer parameters than a GRU"
  ],
  answer:[1],
  explain:"The cell state is updated by addition (a gradient highway). The derivative through time is just the forget gate fₜ — no exploding/vanishing matrix products like vanilla RNNs."
},
{
  id:"p18", topic:"LSTMs & GRUs", exam:false, type:"single",
  q:"For a real-time (streaming) speech-to-text system, should you use a bidirectional LSTM?",
  options:[
    "Yes — bidirectional always improves accuracy",
    "No — bidirectionality needs the entire sequence up front, which streaming doesn't have",
    "Yes — it halves the latency",
    "No — LSTMs can't process audio"
  ],
  answer:[1],
  explain:"A bidirectional model reads the sequence both ways, so it needs the whole input. Real-time/streaming has no future context, so use a unidirectional LSTM/GRU."
},
{
  id:"p19", topic:"Seq2Seq & Attention", exam:false, type:"single",
  q:"Why does a basic (no-attention) encoder-decoder struggle with long input sentences?",
  options:[
    "The decoder runs out of vocabulary",
    "Everything is squeezed into one fixed-size context vector — an information bottleneck where early words fade",
    "The encoder uses the wrong loss function",
    "Long sentences can't be tokenized"
  ],
  answer:[1],
  explain:"The decoder only sees the encoder's final hidden state — one fixed vector with limited capacity. Attention fixes this by letting the decoder look back at all encoder states."
},
{
  id:"p20", topic:"Seq2Seq & Attention", exam:false, type:"multi",
  q:"In the Query-Key-Value view of attention for translation, which mappings are correct?",
  options:[
    "Query = current decoder state (what we're looking for)",
    "Keys = encoder hidden states (what each position advertises)",
    "Values = encoder hidden states (the information retrieved)",
    "Attention weights are fixed and not learned"
  ],
  answer:[0,1,2],
  explain:"Q from the decoder is compared against encoder Keys to get weights (softmax of similarities), which retrieve a weighted sum of Values. Weights are learned end-to-end, not fixed."
},
{
  id:"p21", topic:"Transformers", exam:false, type:"single",
  q:"Why divide QKᵀ by √d_k before softmax in scaled dot-product attention?",
  options:[
    "To normalize the output to sum to 1",
    "Large d_k makes dot products grow, pushing softmax into saturation (tiny gradients); √d_k keeps variance ≈ 1",
    "To reduce the number of heads",
    "To add positional information"
  ],
  answer:[1],
  explain:"Without scaling, large-dimension dot products have large magnitude, so softmax saturates and gradients shrink. Dividing by √d_k keeps the variance ~1 and gradients healthy."
},
{
  id:"p22", topic:"Transformers", exam:false, type:"single",
  q:"A Transformer has 8 attention heads with d_model = 512. What is d_k per head?",
  options:["512", "64", "8", "4096"],
  answer:[1],
  explain:"d_k = d_model / h = 512/8 = 64. Each head works in a 64-dim subspace; concatenating all heads returns to 512."
},
{
  id:"p23", topic:"Transformers", exam:false, type:"single",
  q:"Why does the Transformer decoder use MASKED self-attention while the encoder does not?",
  options:[
    "To save memory",
    "The decoder is autoregressive and must not see future tokens; masking sets future positions to −∞ before softmax",
    "Because the encoder has no positional encoding",
    "To make attention permutation-invariant"
  ],
  answer:[1],
  explain:"During generation, predicting token t may only use tokens ≤ t. The causal mask blocks future positions. The encoder sees the whole input at once, so it needs no mask."
},
{
  id:"p24", topic:"BERT & GPT", exam:false, type:"single",
  q:"Why can't BERT generate text the way GPT can?",
  options:[
    "BERT has too few parameters",
    "BERT uses bidirectional attention (sees all positions at once), so it has no left-to-right causal ordering for sequential generation",
    "BERT was never trained on text",
    "BERT has no tokenizer"
  ],
  answer:[1],
  explain:"BERT (encoder-only, masked-LM) attends to all positions simultaneously — to emit token 5 it would peek at 6+. GPT (decoder-only, causal) predicts the next token left-to-right, enabling generation."
},
{
  id:"p25", topic:"BERT & GPT", exam:false, type:"single",
  q:"GPT-3 can translate from just 2–3 examples in the prompt with no weight updates. What is this called?",
  options:["Fine-tuning", "Few-shot / in-context learning", "Transfer pre-training", "Gradient checkpointing"],
  answer:[1],
  explain:"Few-shot (in-context) learning: the model recognizes the pattern from prompt examples alone — surprising because no parameters change."
},
{
  id:"p26", topic:"ANN vs Classical ML", exam:false, type:"single",
  q:"Why must you apply StandardScaler before feeding tabular data into an MLP?",
  options:[
    "To remove missing values",
    "So features on very different scales don't make some gradients dominate, causing slow/biased convergence",
    "Because MLPs require integer inputs",
    "To one-hot encode the labels"
  ],
  answer:[1],
  explain:"Neural nets compute weighted sums; a feature ranging 0–100000 would swamp one ranging 0–1. Scaling to zero-mean/unit-variance balances gradient updates."
},
{
  id:"p27", topic:"ANN vs Classical ML", exam:false, type:"single",
  q:"On small structured/tabular datasets (< ~10K rows), which usually wins?",
  options:[
    "Deep MLPs, always",
    "Tree-based models (Random Forest / gradient boosting) — they handle non-linearity, mixed types and missing values without tuning",
    "Transformers",
    "CNNs"
  ],
  answer:[1],
  explain:"Always establish a classical baseline first. Tree ensembles reduce variance via bagging and generalize well on small tabular data; MLPs rarely beat them there."
},
{
  id:"p28", topic:"Neural Style Transfer", exam:false, type:"single",
  q:"In neural style transfer, what is being optimized by gradient descent?",
  options:[
    "The VGG19 weights",
    "The pixel values of the generated image, while the network stays frozen",
    "The learning rate schedule",
    "The Gram matrix of the content image"
  ],
  answer:[1],
  explain:"VGG19 is a frozen feature extractor. The generated image's pixels are the variables — adjusted to match the content's deep features and the style's Gram-matrix statistics."
},
{
  id:"p29", topic:"Neural Style Transfer", exam:false, type:"single",
  q:"What does a Gram matrix capture that raw feature maps do not?",
  options:[
    "The exact spatial location of each feature",
    "Pairwise correlations between feature channels (which textures co-occur), discarding spatial location",
    "The number of layers in the network",
    "The learning rate"
  ],
  answer:[1],
  explain:"G_ij = Σ_k F_ik·F_jk sums over spatial positions, collapsing location and encoding which features fire together — a position-invariant descriptor of style/texture."
},
{
  id:"p30", topic:"CNNs", exam:false, type:"single",
  q:"Two stacked 3×3 conv layers (stride 1, no padding) have what effective receptive field on the input?",
  options:["3×3", "5×5", "7×7", "9×9"],
  answer:[1],
  explain:"Each 3×3 layer adds 2 pixels of context: RF = 1 + L·(F−1) = 1 + 2·2 = 5 → 5×5. Three stacked 3×3 layers give 7×7 (matching one 7×7 conv with fewer params)."
}

];
