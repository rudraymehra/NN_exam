/* Matching questions — Deep Learning I: Neural Networks
   kind:"single" => bijection (each option used once, options.length === left.length)
   kind:"multi"  => categorize (options are categories, reused across rows)
   answer[i] = index into options[] that left[i] should map to */
window.MATCH = [

/* ---------- SINGLE MATCH ---------- */
{
  id:"m1", topic:"Activations", exam:true, kind:"single",
  q:"Match each activation function to its description (from the P/Q/R/S exam figure).",
  left:["Sigmoid (Q)","ReLU (R)","Leaky ReLU (S)","Step / Heaviside (P)"],
  options:[
    "Smooth S-curve, output bounded in (0, 1)",
    "Outputs 0 for x < 0, otherwise y = x",
    "Small non-zero slope for x < 0, otherwise y = x",
    "Jumps from 0 to 1 with a discontinuity at x = 0"
  ],
  answer:[0,1,2,3],
  explain:"P = step, Q = sigmoid, R = ReLU, S = Leaky ReLU. The step function is discontinuous (non-differentiable); sigmoid is the smooth (0,1) S-curve."
},
{
  id:"m2", topic:"Loss & Optimization", exam:true, kind:"single",
  q:"Match each optimizer to its defining idea.",
  left:["Vanilla SGD","Momentum","RMSProp","Adam"],
  options:[
    "Plain gradient step, no memory of past gradients",
    "Accumulates a velocity term from past gradients",
    "Per-parameter adaptive rates via a squared-gradient EMA",
    "Momentum + RMSProp + bias correction"
  ],
  answer:[0,1,2,3],
  explain:"Adam fuses momentum (1st moment, β₁=0.9) and RMSProp (2nd moment, β₂=0.999) and adds bias correction. Default lr ≈ 0.001."
},
{
  id:"m3", topic:"Init & Normalization", exam:false, kind:"single",
  q:"Match each technique to what it does.",
  left:["Xavier / Glorot init","He init","BatchNorm","LayerNorm"],
  options:[
    "Var(w) = 1/n_in — for tanh / sigmoid",
    "Var(w) = 2/n_in — for ReLU & variants",
    "Normalizes each feature across the mini-batch",
    "Normalizes each sample across its features (Transformers)"
  ],
  answer:[0,1,2,3],
  explain:"He doubles the variance (2/n_in vs 1/n_in) because ReLU zeros half its inputs. LayerNorm suits variable-length sequences / batch-size-1 inference."
},
{
  id:"m4", topic:"CNN Architectures", exam:false, kind:"single",
  q:"Match each CNN architecture to its headline contribution.",
  left:["AlexNet (2012)","VGG (2014)","GoogLeNet / Inception","ResNet (2015)"],
  options:[
    "Deep + ReLU + GPU + dropout; won ImageNet 2012",
    "Uniform 3×3 filters stacked deep",
    "1×1 bottlenecks + global average pooling (5M params)",
    "Skip connections (y = F(x)+x) enable 152+ layers"
  ],
  answer:[0,1,2,3],
  explain:"Skip connections solve the degradation problem; 1×1 convs + global avg pooling make Inception far more parameter-efficient than VGG (138M params)."
},
{
  id:"m5", topic:"Perceptron → MLP", exam:false, kind:"single",
  q:"Match each part of the network to the correct activation function.",
  left:["Binary classification output","Multi-class output","Hidden layers","Regression output"],
  options:["Sigmoid","Softmax","ReLU","Linear (no activation)"],
  answer:[0,1,2,3],
  explain:"Sigmoid → one probability; softmax → a distribution over classes; ReLU → hidden layers (avoids vanishing gradients); linear → unbounded regression target."
},
{
  id:"m6", topic:"Seq2Seq & Attention", exam:false, kind:"single",
  q:"Match each attention component to its role in seq2seq translation.",
  left:["Query","Key","Value","Attention weight αₜᵢ"],
  options:[
    "The current decoder state — what we're looking for",
    "What each encoder position advertises",
    "The information retrieved from each encoder position",
    "softmax of the Query·Key similarity scores"
  ],
  answer:[0,1,2,3],
  explain:"Q (decoder) is compared to Keys (encoder) → softmax weights → weighted sum of Values. Soft attention is differentiable; hard attention (argmax) is not."
},

/* ---------- MULTIPLE MATCH (categorize) ---------- */
{
  id:"mm1", topic:"Training toolkit", exam:true, kind:"multi",
  q:"Categorize each technique. (Options repeat — this is a multiple-match.)",
  left:["Dropout","L2 / weight decay","Adam","BatchNorm","Early stopping","Momentum","LayerNorm","Data augmentation"],
  options:["Regularization","Optimization","Normalization"],
  answer:[0,0,1,2,0,1,2,0],
  explain:"Regularization (fight overfitting): dropout, L2, early stopping, augmentation. Optimization (how you descend): Adam, momentum. Normalization (stabilize activations): BatchNorm, LayerNorm."
},
{
  id:"mm2", topic:"RNNs", exam:false, kind:"multi",
  q:"Categorize each task by its RNN input→output configuration.",
  left:["Sentiment analysis","Machine translation","POS tagging","Document classification","Named entity recognition"],
  options:["Many-to-one","Many-to-many"],
  answer:[0,1,1,0,1],
  explain:"Many-to-one collapses a whole sequence into one label (sentiment, doc class). Many-to-many emits a label per token / a new sequence (translation, POS, NER)."
},
{
  id:"mm3", topic:"BERT & GPT", exam:false, kind:"multi",
  q:"For each property, choose the model it describes.",
  left:["Bidirectional attention","Causal (left-to-right) masking","Masked-LM pre-training","Next-token prediction","Best for text generation","Best for classification / NER"],
  options:["BERT","GPT"],
  answer:[0,1,0,1,1,0],
  explain:"The only architectural difference is the attention mask: BERT sees all positions (encoder, MLM) → understanding; GPT is causal (decoder, next-token) → generation."
}

];
